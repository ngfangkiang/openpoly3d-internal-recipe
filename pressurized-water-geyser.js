// Asset: pressurized_water_geyser | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Pivot: bottom-center
// Stylized vinyl pressurized water geyser with basalt vent, optional hydraulic collar, and glTF-safe MASK + single-BLEND plume.

export const meta = {
    id: 'pressurized_water_geyser',
    name: 'Pressurized Water Geyser',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_geyser', 'vertical_launch', 'night_beacon'],
    sceneTags: ['vfx', 'water', 'geyser', 'pressurized', 'plume', 'hydraulic', 'fountain', 'hazard'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacial_aqua', options: ['glacial_aqua', 'thermal_teal', 'storm_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        jetHeight: { type: 'number', group: 'proportion', default: 1.9, min: 1.3, max: 2.5, step: 0.3 },
        hasPressureCollar: { type: 'boolean', group: 'structure', default: true },
        dropletCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Pressurized Aqua Geyser',
            values: { colorway: 'glacial_aqua', accentColor: '', scale: 1.0, jetHeight: 1.9, hasPressureCollar: true, dropletCount: 6, nightMode: false }
        },
        compact_min: {
            label: 'Compact Thermal Fissure',
            values: { colorway: 'thermal_teal', accentColor: '', scale: 0.75, jetHeight: 1.3, hasPressureCollar: false, dropletCount: 4, nightMode: false }
        },
        grand_max: {
            label: 'Grand Storm Surge',
            values: { colorway: 'storm_cobalt', accentColor: '', scale: 1.35, jetHeight: 2.5, hasPressureCollar: true, dropletCount: 8, nightMode: false }
        },
        night_or_state: {
            label: 'Night Bioluminescent Jet',
            values: { colorway: 'glacial_aqua', accentColor: '#00E5FF', scale: 1.05, jetHeight: 2.2, hasPressureCollar: true, dropletCount: 6, nightMode: true }
        },
        alt_silhouette: {
            label: 'Natural Mineral Spring',
            values: { colorway: 'thermal_teal', accentColor: '#40F2D0', scale: 1.15, jetHeight: 1.6, hasPressureCollar: false, dropletCount: 8, nightMode: false }
        }
    },
    relatedAssets: ['steam_pressure_vent', 'whirlpool_vortex_ring', 'hydraulic_valve_pedestal', 'tidal_shockwave_burst'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeTaperedTube, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeVfxAlphaGradient, makeVolumetricShellPair,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacial_aqua', 'thermal_teal', 'storm_cobalt'], 'glacial_aqua');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
    const jetHeightVal = clamp(options.jetHeight, 1.3, 2.5, 1.9);
    const hasPressureCollar = options.hasPressureCollar !== undefined ? Boolean(options.hasPressureCollar) : true;
    const dropletCount = clampInt(options.dropletCount, 4, 8, 6);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, scale: scaleVal, jetHeight: jetHeightVal, hasPressureCollar, dropletCount, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        glacial_aqua: {
            ramp: ['#FFFFFF', '#B8F7FF', '#1CA9E8', '#0D3B66'],
            water: '#38C6F4',
            foam: '#EEF8FF',
            glow: '#00E5FF',
            rock: '#4E5866',
            backing: '#1B222C',
            iron: '#3A434F',
            brass: '#D4A24C'
        },
        thermal_teal: {
            ramp: ['#FFFFFF', '#A8FFE8', '#1CC29F', '#0B4646'],
            water: '#2CD4B0',
            foam: '#EEFFF9',
            glow: '#38F2C6',
            rock: '#535A56',
            backing: '#1A2422',
            iron: '#3E4745',
            brass: '#CFA052'
        },
        storm_cobalt: {
            ramp: ['#F2FAFF', '#8CC8FF', '#2463D6', '#101E4A'],
            water: '#3B82F6',
            foam: '#E6F2FF',
            glow: '#4DA6FF',
            rock: '#434A59',
            backing: '#161B26',
            iron: '#333B4A',
            brass: '#C99B49'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacial_aqua;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = scaleVal;
    const L = strictLayout({
        S,
        rBase: 0.78 * S,
        ventH: 0.34 * S,
        rNozzle: 0.24 * S,
        jetH: jetHeightVal * S,
        rCrown: 0.56 * S,
        rPipe: 0.068 * S,
        rGauge: 0.088 * S,
        rValve: 0.13 * S,
        hasPressureCollar,
        dropletCount
    });

    const texCaustics = makeVfxAlphaGradient('voronoi_caustics', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texSpray = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFoamArc = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_geyser_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matRock = makeMat('mat_geyser_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.04, microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matIron = makeMat('mat_geyser_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.82, microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_geyser_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matFoamSolid = makeMat('mat_geyser_foam', 'primary_surface', {
        color: pal.foam, roughness: 0.42, metalness: 0.02
    });
    const matWaterCore = makeMat('mat_geyser_water_core', 'emissive_core', {
        color: pal.water, map: texCaustics, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matDroplet = makeMat('mat_geyser_droplet', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    const matSprayMask = makeMat('mat_geyser_spray_mask', 'emissive_core', {
        color: '#FFFFFF', map: texSpray, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.24, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matFoamMask = makeMat('mat_geyser_foam_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFoamArc, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.28, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.10 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });
    const matMistHalo = makeMat('mat_geyser_mist_halo', 'emissive_core', {
        color: glowHex, roughness: 0.22, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.20 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });

    const matGaugeDial = makeCanvasDecal('mat_geyser_gauge_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#F7F3E8';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2B313B';
        ctx.lineWidth = w * 0.04;
        ctx.stroke();
        ctx.strokeStyle = '#D93838';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, -Math.PI * 0.15, Math.PI * 0.32);
        ctx.stroke();
        ctx.strokeStyle = '#1E242B';
        ctx.lineWidth = w * 0.025;
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r * 0.64, cy + Math.sin(ang) * r * 0.64);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.84, cy + Math.sin(ang) * r * 0.84);
            ctx.stroke();
        }
        ctx.strokeStyle = '#C92A2A';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.62, cy - r * 0.22);
        ctx.stroke();
        ctx.fillStyle = '#2B313B';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1E242B';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + r * 0.52, w * 0.48);
    }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.05 });

    registerMaterialEffect(matWaterCore, {
        scrollUV: [0, -2.2],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.8,
        pulseAmpRange: [0.80, 1.30]
    });
    registerMaterialEffect(matSprayMask, {
        scrollUV: [0.25, -2.6],
        pulseHz: 2.2,
        pulseAmpRange: [0.75, 1.35]
    });
    registerMaterialEffect(matFoamMask, {
        scrollUV: [0.45, -1.6],
        pulseHz: 1.6,
        pulseAmpRange: [0.78, 1.25]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacial_aqua;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_geyser_backing) matByName.mat_geyser_backing.color.set(p.backing);
        if (matByName.mat_geyser_rock) matByName.mat_geyser_rock.color.set(p.rock);
        if (matByName.mat_geyser_iron) matByName.mat_geyser_iron.color.set(p.iron);
        if (matByName.mat_geyser_brass) matByName.mat_geyser_brass.color.set(p.brass);
        if (matByName.mat_geyser_foam) matByName.mat_geyser_foam.color.set(p.foam);
        if (matByName.mat_geyser_water_core) matByName.mat_geyser_water_core.color.set(p.water);
        if (matByName.mat_geyser_droplet) matByName.mat_geyser_droplet.color.set(p.water);
        if (matByName.mat_geyser_mist_halo) matByName.mat_geyser_mist_halo.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_geyser_water_core', 0.42, 1.45],
            ['mat_geyser_droplet', 0.15, 0.65],
            ['mat_geyser_spray_mask', 0.45, 1.35],
            ['mat_geyser_foam_mask', 0.30, 1.10],
            ['mat_geyser_mist_halo', 0.38, 1.20]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Daylight Dark-Backing Plinth & Basalt Vent Crater
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 1.12, 0],
        [L.rBase * 1.08, 0.024 * S],
        [L.rBase * 0.55, 0.028 * S],
        [0, 0.022 * S]
    ], lodSeg(24, 12));
    const backingMesh = markNamedPart(makeMesh('geyser_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const ventMoundGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.01 * S],
        [L.rBase * 0.86, 0.01 * S],
        [L.rBase * 0.72, L.ventH * 0.42],
        [L.rNozzle * 1.48, L.ventH * 0.84],
        [L.rNozzle * 1.28, L.ventH],
        [L.rNozzle * 0.92, L.ventH * 0.96],
        [L.rNozzle * 0.82, L.ventH * 0.55],
        [0, L.ventH * 0.48]
    ], lodSeg(22, 12)));
    const ventMound = markNamedPart(makeMesh('geyser_vent_mound', ventMoundGeo, matRock));
    animGroup.add(ventMound);
    ventMoundGeo.dispose();

    const throatGlowGeo = makeLatheProfile([
        [0, L.ventH * 0.62],
        [L.rNozzle * 0.96, L.ventH * 0.62],
        [L.rNozzle * 1.02, L.ventH * 0.96],
        [0, L.ventH * 0.96]
    ], lodSeg(16, 10));
    const throatGlow = markNamedPart(makeMesh('geyser_throat_core', throatGlowGeo, matWaterCore));
    animGroup.add(throatGlow);
    throatGlowGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.28;
        const rRock = (0.16 + (i % 3) * 0.035) * S;
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRock, {
            wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.2,
            scaleX: 1.25, scaleY: 0.72 + (i % 2) * 0.22, scaleZ: 1.05, seed: 41 + i * 17
        })));
        const rock = makeMesh(`geyser_crater_rock_${i + 1}`, rockGeo, matRock);
        const dist = L.rBase * (0.68 + (i % 2) * 0.14);
        rock.position.set(Math.cos(ang) * dist, rRock * 0.44, Math.sin(ang) * dist);
        rock.rotation.set((rand() - 0.5) * 0.14, ang + 0.4, (rand() - 0.5) * 0.14);
        animGroup.add(rock);
        rockGeo.dispose();
    }

    // 2. Optional Pressurized Hydraulic Nozzle Collar, Side Manifold, Gauge & Valve Wheel
    if (L.hasPressureCollar) {
        const collarY = L.ventH * 0.68;
        const collarGeo = makeLatheProfile([
            [0, collarY - 0.02 * S],
            [L.rNozzle * 1.66, collarY - 0.02 * S],
            [L.rNozzle * 1.72, collarY + 0.02 * S],
            [L.rNozzle * 1.72, collarY + 0.095 * S],
            [L.rNozzle * 1.54, collarY + 0.115 * S],
            [L.rNozzle * 1.38, collarY + 0.19 * S],
            [L.rNozzle * 1.12, collarY + 0.20 * S],
            [L.rNozzle * 0.96, collarY + 0.16 * S],
            [0, collarY + 0.10 * S]
        ], lodSeg(22, 12));
        const collarMesh = markNamedPart(makeMesh('nozzle_pressure_collar', collarGeo, matIron));
        animGroup.add(collarMesh);
        collarGeo.dispose();

        const boltGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.028 * S, 0.036 * S], [0.022 * S, 0.044 * S], [0, 0.044 * S]
        ], 6);
        for (let b = 0; b < 6; b++) {
            const ba = (b / 6) * Math.PI * 2 + Math.PI / 6;
            const bolt = makeMesh(`nozzle_flange_bolt_${b + 1}`, boltGeo, matBrass);
            bolt.position.set(Math.cos(ba) * L.rNozzle * 1.56, collarY + 0.088 * S, Math.sin(ba) * L.rNozzle * 1.56);
            animGroup.add(bolt);
        }
        boltGeo.dispose();

        // Front-Right Pressurized Intake Pipe & PSI Gauge
        const pipePts = [
            [L.rNozzle * 1.20, collarY + 0.04 * S, 0.04 * S],
            [L.rNozzle * 1.95, collarY + 0.03 * S, 0.09 * S],
            [L.rBase * 0.72, collarY * 0.85, 0.16 * S],
            [L.rBase * 0.76, 0.04 * S, 0.18 * S]
        ];
        const pipeGeo = makeTaperedTube(pipePts, L.rPipe, 16, 10, { capEnds: true });
        const pipeMesh = markNamedPart(makeMesh('pressure_intake_pipe', pipeGeo, matIron));
        animGroup.add(pipeMesh);
        pipeGeo.dispose();

        const gaugeStem = makeStrutBetween(
            'pressure_gauge_stem',
            [L.rNozzle * 1.98, collarY + 0.04 * S, 0.10 * S],
            [L.rNozzle * 2.08, collarY + 0.24 * S, 0.12 * S],
            0.024 * S, matBrass, { embed: 0.018 * S, parent: animGroup }
        );
        markNamedPart(gaugeStem);

        const gaugeGeo = makeLatheProfile([
            [0, -0.034 * S],
            [L.rGauge * 0.94, -0.034 * S],
            [L.rGauge, -0.022 * S],
            [L.rGauge, 0.028 * S],
            [L.rGauge * 0.88, 0.036 * S],
            [0, 0.036 * S]
        ], 18);
        gaugeGeo.rotateX(Math.PI * 0.5);
        const gaugeHousing = markNamedPart(makeMesh('pressure_gauge_housing', gaugeGeo, matBrass));
        gaugeHousing.position.set(L.rNozzle * 2.08, collarY + 0.29 * S, 0.13 * S);
        gaugeHousing.rotation.y = 0.28;
        animGroup.add(gaugeHousing);
        gaugeGeo.dispose();

        mountSurfaceDecal('pressure_gauge_dial', gaugeHousing, matGaugeDial, [L.rGauge * 1.56, L.rGauge * 1.56], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S
        });

        // Back-Left Articulated Pressure Valve Wheel (back_34 focal detail)
        const valveStemPos = [-L.rNozzle * 1.52, collarY + 0.04 * S, -L.rNozzle * 0.88];
        const valveHubPos = [-L.rNozzle * 1.92, collarY + 0.06 * S, -L.rNozzle * 1.12];
        makeStrutBetween('valve_stem_mount', valveStemPos, valveHubPos, 0.032 * S, matIron, {
            embed: 0.02 * S, parent: animGroup
        });

        const valvePivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', animGroup, valveHubPos, {
            role: 'valve_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 8, 18);
        const valveRim = makeMesh('valve_wheel_rim', valveRimGeo, matBrass);
        valvePivot.add(valveRim);
        valveRimGeo.dispose();

        const valveCapGeo = makeLatheProfile([
            [0, -0.024 * S], [0.036 * S, -0.024 * S], [0.036 * S, 0.028 * S], [0, 0.034 * S]
        ], 10);
        valveCapGeo.rotateX(Math.PI * 0.5);
        const valveCap = makeMesh('valve_wheel_hub', valveCapGeo, matIron);
        valvePivot.add(valveCap);
        valveCapGeo.dispose();

        for (let s = 0; s < 4; s++) {
            const sa = (s / 4) * Math.PI * 2;
            makeStrutBetween(`valve_spoke_${s + 1}`, [0, 0, 0], [Math.cos(sa) * L.rValve, Math.sin(sa) * L.rValve, 0], 0.015 * S, matBrass, {
                embed: 0.012 * S, parent: valvePivot
            });
        }
    }

    // 3. Erupting Pressurized Water Core Column (Opaque Glossy Caustic Core)
    const coreStartY = L.ventH * 0.72;
    const coreSpanH = L.jetH - coreStartY;
    const coreJetGeo = makeLatheProfile([
        [0, coreStartY],
        [L.rNozzle * 0.78, coreStartY],
        [L.rNozzle * 0.64, coreStartY + coreSpanH * 0.14],
        [L.rNozzle * 0.76, coreStartY + coreSpanH * 0.34],
        [L.rNozzle * 0.68, coreStartY + coreSpanH * 0.56],
        [L.rNozzle * 0.88, coreStartY + coreSpanH * 0.78],
        [L.rCrown * 0.68, L.jetH * 0.96],
        [L.rCrown * 0.42, L.jetH * 1.03],
        [0, L.jetH * 1.05]
    ], lodSeg(20, 12));
    const coreJet = markNamedPart(makeMesh('geyser_water_core', coreJetGeo, matWaterCore));
    coreJet.userData.allowFloat = true;
    animGroup.add(coreJet);
    coreJetGeo.dispose();

    // 4. Inner Fast-Spinning Pressurized Vortex Sheath (glTF MASK, Zero Sort Pop)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.ventH * 0.84, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -36, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 1.6 }
    }));
    const vortexGeo = makeErodedVortexGeo(L.rNozzle * 0.96, L.rCrown * 0.94, coreSpanH * 0.92, {
        radialSeg: lodSeg(20, 12), heightSeg: 9, twistTurns: 1.45, waistPinch: 0.24
    });
    const vortexMesh = markNamedPart(makeMesh('geyser_vortex_sheath', vortexGeo, matSprayMask, false));
    vortexMesh.userData.allowFloat = true;
    ringInnerPivot.add(vortexMesh);
    vortexGeo.dispose();

    // 5. Outer Counter-Rotating Foam Shockwave Arcs & Airborne Droplets (Sector-Split MASK)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.ventH * 0.88, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0.02 * S, bobHz: 1.1 }
    }));

    const arcLevels = [
        { y: 0.04 * S, rIn: L.rNozzle * 1.18, rOut: L.rBase * 0.92, h: 0.16 * S },
        { y: coreSpanH * 0.42, rIn: L.rNozzle * 0.92, rOut: L.rNozzle * 1.62, h: 0.18 * S },
        { y: coreSpanH * 0.78, rIn: L.rCrown * 0.56, rOut: L.rCrown * 1.12, h: 0.20 * S }
    ];
    for (let a = 0; a < 3; a++) {
        const lvl = arcLevels[a];
        const arcGeo = makeShockwaveRingGeo(lvl.rIn, lvl.rOut, lvl.h, {
            arcDeg: 112, startDeg: a * 120 + 15, waveCount: 4, waveAmp: 0.028 * S
        });
        const arcMesh = makeMesh(`geyser_foam_arc_${a + 1}`, arcGeo, matFoamMask, false);
        arcMesh.position.y = lvl.y;
        arcMesh.userData.allowFloat = true;
        ringOuterPivot.add(arcMesh);
        arcGeo.dispose();
    }

    // Parabolic Water Splash Arcs erupting from upper jet
    for (let p = 0; p < 3; p++) {
        const pa = (p / 3) * Math.PI * 2 + 0.52;
        const cA = Math.cos(pa);
        const sA = Math.sin(pa);
        const splashPts = [
            [cA * L.rNozzle * 0.55, coreSpanH * 0.82, sA * L.rNozzle * 0.55],
            [cA * L.rCrown * 0.82, coreSpanH * 1.02, sA * L.rCrown * 0.82],
            [cA * L.rCrown * 1.18, coreSpanH * 0.86, sA * L.rCrown * 1.18],
            [cA * L.rCrown * 1.32, coreSpanH * 0.52, sA * L.rCrown * 1.32]
        ];
        const splashGeo = makeTaperedTube(splashPts, [0.055 * S, 0.048 * S, 0.032 * S, 0.012 * S], 12, 8, { capEnds: true });
        const splashMesh = makeMesh(`geyser_splash_stream_${p + 1}`, splashGeo, matDroplet, false);
        splashMesh.userData.allowFloat = true;
        ringOuterPivot.add(splashMesh);
        splashGeo.dispose();
    }

    // Airborne Teardrop Water Droplets
    const dropGeo = makeLatheProfile([
        [0, -0.055 * S],
        [0.042 * S, -0.035 * S],
        [0.046 * S, 0.0],
        [0.024 * S, 0.045 * S],
        [0, 0.082 * S]
    ], 10);
    for (let d = 0; d < L.dropletCount; d++) {
        const da = (d / L.dropletCount) * Math.PI * 2 + 0.22;
        const rad = L.rCrown * (0.86 + (d % 2) * 0.34);
        const dy = coreSpanH * (0.34 + ((d * 3) % L.dropletCount) / L.dropletCount * 0.62);
        const drop = makeMesh(`geyser_water_droplet_${d + 1}`, dropGeo, matDroplet, false);
        drop.position.set(Math.cos(da) * rad, dy, Math.sin(da) * rad);
        drop.rotation.set(0.35 * Math.sin(da), da, -0.35 * Math.cos(da));
        drop.userData.allowFloat = true;
        ringOuterPivot.add(drop);
    }
    dropGeo.dispose();

    // 6. Bobbing Foam Crown Plume & Single BLEND Mist Halo (float_pivot)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.jetH, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.06 * S, bobHz: 1.4 }
    }));

    const crownGeo = makeSmoothBlob(L.rCrown * 0.62, {
        wSeg: 14, hSeg: 10, amp: 0.14, freq: 2.6, scaleX: 1.24, scaleY: 0.70, scaleZ: 1.24, seed: 91
    });
    const crownPair = makeVolumetricShellPair('geyser_crown_plume', crownGeo, matFoamSolid, matMistHalo, { coreScale: 0.74 });
    crownPair.coreMesh.userData.allowFloat = true;
    crownPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(crownPair.group);
    crownGeo.dispose();

    for (let f = 0; f < 4; f++) {
        const fa = (f / 4) * Math.PI * 2 + 0.4;
        const puffGeo = makeSmoothBlob((0.16 + (f % 2) * 0.04) * S, {
            wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.4, scaleX: 1.15, scaleY: 0.82, scaleZ: 1.10, seed: 120 + f * 13
        });
        const puff = makeMesh(`geyser_crown_puff_${f + 1}`, puffGeo, matFoamSolid, false);
        puff.position.set(Math.cos(fa) * L.rCrown * 0.64, (f % 2 === 0 ? -0.06 : 0.08) * S, Math.sin(fa) * L.rCrown * 0.64);
        puff.userData.allowFloat = true;
        floatPivot.add(puff);
        puffGeo.dispose();
    }

    // 7. Hardware Sockets & Analytical Colliders
    addSocket('vfx_origin', animGroup, [0, L.ventH, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_muzzle'] });
    addSocket('port_a', animGroup, [L.rBase * 0.76, L.ventH * 0.36, 0.18 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([backingMesh, ventMound], { name: 'col_geyser_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([coreJet, crownPair.coreMesh], { name: 'col_geyser_plume', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'prop' });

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