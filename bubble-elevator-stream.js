// Asset: bubble_elevator_stream | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Underwater vertical bubble elevator column with counter-rotating current vortex, sculpted seabed vent, and buoyant pearl core.
export const meta = {
    id: 'bubble_elevator_stream',
    name: 'Bubble Elevator Stream',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['vertical_lift', 'underwater_vfx', 'rotary_stream', 'night_beacon'],
    sceneTags: ['vfx', 'bubble', 'elevator', 'stream', 'water', 'underwater', 'vortex', 'current'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aqua_lagoon', options: ['aqua_lagoon', 'abyssal_biolum', 'thermal_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        streamHeight: { type: 'number', group: 'proportion', default: 2.1, min: 1.5, max: 2.8, step: 0.25 },
        bubbleCount: { type: 'number', group: 'structure', default: 10, min: 6, max: 14, step: 2 },
        hasVentGrate: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Lagoon Bubble Lift', values: { colorway: 'aqua_lagoon', accentColor: '', streamHeight: 2.1, bubbleCount: 10, hasVentGrate: true, nightMode: false } },
        compact_min: { label: 'Compact Natural Vent', values: { colorway: 'aqua_lagoon', accentColor: '', streamHeight: 1.5, bubbleCount: 6, hasVentGrate: false, nightMode: false } },
        grand_max: { label: 'Grand Abyssal Column', values: { colorway: 'abyssal_biolum', accentColor: '', streamHeight: 2.8, bubbleCount: 14, hasVentGrate: true, nightMode: false } },
        night_or_state: { label: 'Bioluminescent Surge', values: { colorway: 'abyssal_biolum', accentColor: '#00E5FF', streamHeight: 2.25, bubbleCount: 12, hasVentGrate: true, nightMode: true } },
        alt_silhouette: { label: 'Thermal Geyser Stream', values: { colorway: 'thermal_amber', accentColor: '#FF9E2C', streamHeight: 2.5, bubbleCount: 8, hasVentGrate: false, nightMode: false } }
    },
    relatedAssets: ['coral_geyser_vent', 'whirlpool_current_ring', 'seafloor_kelp_buoy', 'abyssal_oxygen_bubble'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeSmoothBlob, makeTaperedTube,
        makeErodedVortexGeo, makeShockwaveRingGeo, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeCanvasDecal, mountSurfaceDecal, registerMaterialEffect, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aqua_lagoon', 'abyssal_biolum', 'thermal_amber'], 'aqua_lagoon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const streamHeight = clamp(options.streamHeight, 1.5, 2.8, 2.1);
    const bubbleCount = clampInt(options.bubbleCount, 6, 14, 10);
    const hasVentGrate = options.hasVentGrate !== undefined ? Boolean(options.hasVentGrate) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, streamHeight, bubbleCount, hasVentGrate, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        aqua_lagoon: {
            ramp: ['#FFFFFF', '#B8FAFF', '#28C7E6', '#0A4F7A'],
            foamRamp: ['#FFFFFF', '#E2FDFF', '#7AE8F5', '#1B7B9E'],
            glow: '#00E5FF',
            bubble: '#D6FBFF',
            stone: '#2E3B46',
            backing: '#141D26',
            iron: '#3A4652',
            brass: '#D4A24C'
        },
        abyssal_biolum: {
            ramp: ['#FFFFFF', '#99F6FF', '#2F6FD6', '#161142'],
            foamRamp: ['#FFFFFF', '#B8E8FF', '#4D8BFF', '#1E1B5E'],
            glow: '#00E5FF',
            bubble: '#C4E7FF',
            stone: '#262B3A',
            backing: '#111521',
            iron: '#343A4A',
            brass: '#C99B58'
        },
        thermal_amber: {
            ramp: ['#FFFFFF', '#FFF0A8', '#FF9E2C', '#6B240E'],
            foamRamp: ['#FFFFFF', '#FFF6CC', '#FFB85C', '#8C3A16'],
            glow: '#FF9E2C',
            bubble: '#FFF2D6',
            stone: '#3D3532',
            backing: '#1B1615',
            iron: '#453D3B',
            brass: '#D9A441'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aqua_lagoon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hScale = streamHeight / 2.1;
    const L = strictLayout({
        streamH: streamHeight,
        rBase: 0.78 * Math.min(1.12, 0.90 + 0.10 * hScale),
        baseH: 0.14,
        rVentOuter: 0.56 * Math.min(1.10, 0.92 + 0.08 * hScale),
        rVentInner: 0.36 * Math.min(1.10, 0.92 + 0.08 * hScale),
        ventCollarH: 0.16,
        rColumnBot: 0.32,
        rColumnTop: 0.54,
        coreY: streamHeight * 0.54,
        rOrb: 0.16,
        rBubbleMin: 0.052,
        rBubbleMax: 0.135,
        rGauge: 0.075,
        hasVentGrate,
        bubbleCount
    });

    const texCurrent = makeVfxAlphaGradient('voronoi_caustics', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFoam = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.foamRamp });
    const texSwirl = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_seabed_backing', 'stone_mineral', { color: pal.backing, roughness: 0.90, metalness: 0.04, microKind: 'stone' });
    const matStone = makeMat('mat_reef_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.04, microKind: 'stone' });
    const matIron = makeMat('mat_vent_iron', 'secondary_trim', { color: pal.iron, roughness: 0.56, metalness: 0.34, hdrMetalness: 0.65, microKind: 'metal' });
    const matBrass = makeMat('mat_vent_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86, microKind: 'metal' });
    const matBubble = makeMat('mat_bubble_pearl', 'glass_clear', {
        color: pal.bubble, roughness: 0.10, metalness: 0.12, clearcoat: 0.85, clearcoatRoughness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matCurrentMask = makeMat('mat_current_mask', 'emissive_core', {
        color: '#FFFFFF', map: texCurrent, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matFoamMask = makeMat('mat_foam_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFoam, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matSwirlMask = makeMat('mat_swirl_flipbook', 'emissive_core', {
        color: '#FFFFFF', map: texSwirl, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_lift_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_lift_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_vent_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rDial = w * 0.44;
        ctx.fillStyle = '#182430';
        ctx.beginPath();
        ctx.arc(cx, cy, rDial, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        for (let t = 0; t < 9; t++) {
            const a = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
            ctx.strokeStyle = t >= 6 ? '#FF6B4A' : '#8FD3F4';
            ctx.lineWidth = w * 0.025;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rDial * 0.68, cy + Math.sin(a) * rDial * 0.68);
            ctx.lineTo(cx + Math.cos(a) * rDial * 0.88, cy + Math.sin(a) * rDial * 0.88);
            ctx.stroke();
        }
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rDial * 0.55, cy - rDial * 0.38);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.07, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#B8FAFF';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + rDial * 0.56, w * 0.55);
    }, { size: 256, clipCircle: true, roughness: 0.16, metalness: 0.08, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 0.90, nightUseAccent: true });

    registerMaterialEffect(matCurrentMask, { scrollUV: [0.18, -1.65], pulseHz: 1.5, pulseAmpRange: [0.78, 1.28] });
    registerMaterialEffect(matFoamMask, { scrollUV: [0.42, -1.15], pulseHz: 1.8, pulseAmpRange: [0.75, 1.32] });
    registerMaterialEffect(matSwirlMask, { flipbookGrid: [4, 4], flipbookFps: roleProfile.materialEffects.flipbookFps || 16, pulseHz: 1.3, pulseAmpRange: [0.80, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aqua_lagoon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_seabed_backing) matByName.mat_seabed_backing.color.set(p.backing);
        if (matByName.mat_reef_stone) matByName.mat_reef_stone.color.set(p.stone);
        if (matByName.mat_vent_iron) matByName.mat_vent_iron.color.set(p.iron);
        if (matByName.mat_vent_brass) matByName.mat_vent_brass.color.set(p.brass);
        if (matByName.mat_bubble_pearl) matByName.mat_bubble_pearl.color.set(p.bubble);
        for (const [mName, dInt, nInt] of [
            ['mat_bubble_pearl', 0.30, 0.85],
            ['mat_current_mask', 0.72, 1.45],
            ['mat_foam_mask', 0.65, 1.35],
            ['mat_swirl_flipbook', 0.78, 1.50],
            ['mat_lift_core_solid', 0.90, 1.75],
            ['mat_lift_halo_blend', 0.60, 1.30],
            ['mat_vent_gauge_decal', 0.25, 0.90]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // Grounded seabed dark backing plinth (daylight/snow contrast & physical anchor)
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase * 0.96, L.baseH * 0.55],
        [L.rVentOuter * 1.08, L.baseH],
        [L.rVentInner * 0.92, L.baseH * 0.78],
        [0, L.baseH * 0.62]
    ], lodSeg(24, 16));
    const plinthMesh = markNamedPart(makeMesh('seabed_backing_plinth', plinthGeo, matBacking));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const outerTrimGeo = makeLatheProfile([
        [0, L.baseH * 0.45],
        [L.rBase * 0.88, L.baseH * 0.45],
        [L.rBase * 0.84, L.baseH * 0.86],
        [L.rVentOuter * 1.02, L.baseH * 0.86],
        [0, L.baseH * 0.52]
    ], lodSeg(20, 14));
    const outerTrim = markNamedPart(makeMesh('seabed_stone_ring', outerTrimGeo, matStone));
    animGroup.add(outerTrim);
    outerTrimGeo.dispose();

    // Asymmetric seabed reef boulders around perimeter
    const rockSpecs = [
        { ang: 0.35, rFrac: 0.86, s: [0.16, 0.12, 0.14], y: 0.05 },
        { ang: 1.55, rFrac: 0.82, s: [0.13, 0.09, 0.12], y: 0.04 },
        { ang: 2.75, rFrac: 0.88, s: [0.18, 0.14, 0.15], y: 0.06 },
        { ang: 4.10, rFrac: 0.84, s: [0.14, 0.10, 0.13], y: 0.045 },
        { ang: 5.30, rFrac: 0.80, s: [0.11, 0.08, 0.10], y: 0.035 }
    ];
    const rockBaseGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(1, 1)));
    for (let i = 0; i < rockSpecs.length; i++) {
        const rk = rockSpecs[i];
        const rock = makeMesh(`seabed_reef_rock_${i + 1}`, rockBaseGeo, matStone);
        rock.scale.set(rk.s[0], rk.s[1], rk.s[2]);
        rock.position.set(Math.cos(rk.ang) * L.rBase * rk.rFrac, rk.y, Math.sin(rk.ang) * L.rBase * rk.rFrac);
        rock.rotation.set((rand() - 0.5) * 0.35, rk.ang + 0.4, (rand() - 0.5) * 0.35);
        animGroup.add(rock);
    }
    rockBaseGeo.dispose();

    // Optional mechanical seabed vent nozzle, grate vanes, rivets & side pressure valve
    if (L.hasVentGrate) {
        const collarGeo = makeLatheProfile([
            [0, L.baseH - 0.02],
            [L.rVentOuter, L.baseH - 0.02],
            [L.rVentOuter, L.baseH + L.ventCollarH * 0.48],
            [L.rVentOuter * 0.92, L.baseH + L.ventCollarH],
            [L.rVentInner * 1.04, L.baseH + L.ventCollarH],
            [L.rVentInner, L.baseH + L.ventCollarH * 0.35],
            [0, L.baseH + 0.02]
        ], lodSeg(24, 16));
        const collarMesh = markNamedPart(makeMesh('vent_nozzle_collar', collarGeo, matIron));
        animGroup.add(collarMesh);
        collarGeo.dispose();

        const rimLipGeo = new THREE.TorusGeometry(L.rVentOuter * 0.94, 0.028, 8, lodSeg(24, 16));
        rimLipGeo.rotateX(Math.PI * 0.5);
        const rimLip = markNamedPart(makeMesh('vent_brass_lip', rimLipGeo, matBrass));
        rimLip.position.set(0, L.baseH + L.ventCollarH - 0.006, 0);
        animGroup.add(rimLip);
        rimLipGeo.dispose();

        const vaneGeo = makeRoundedBox(L.rVentInner * 1.96, 0.036, 0.034, 0.008, 2);
        for (let v = 0; v < 4; v++) {
            const vane = makeMesh(`vent_grate_vane_${v + 1}`, vaneGeo, matIron);
            vane.position.set(0, L.baseH + L.ventCollarH * 0.58 + (v % 2) * 0.012, 0);
            vane.rotation.y = (v / 4) * Math.PI;
            animGroup.add(vane);
        }
        vaneGeo.dispose();

        const rivetGeo = new THREE.CylinderGeometry(0.024, 0.028, 0.026, 8);
        for (let r = 0; r < 6; r++) {
            const ra = (r / 6) * Math.PI * 2 + 0.25;
            const rivet = makeMesh(`vent_flange_rivet_${r + 1}`, rivetGeo, matBrass);
            rivet.position.set(Math.cos(ra) * L.rVentOuter * 0.95, L.baseH + L.ventCollarH * 0.56, Math.sin(ra) * L.rVentOuter * 0.95);
            animGroup.add(rivet);
        }
        rivetGeo.dispose();

        // Asymmetric hero side pressure-valve & gauge assembly (+X/+Z front-right)
        const valveAngle = 0.52;
        const vx = Math.cos(valveAngle) * (L.rVentOuter + 0.08);
        const vz = Math.sin(valveAngle) * (L.rVentOuter + 0.08);
        const pipePts = [
            [Math.cos(valveAngle) * (L.rVentOuter - 0.06), L.baseH + 0.06, Math.sin(valveAngle) * (L.rVentOuter - 0.06)],
            [vx, L.baseH + 0.08, vz],
            [vx * 1.08, L.baseH + 0.25, vz * 1.08]
        ];
        const pipeGeo = makeTaperedTube(pipePts, [0.048, 0.044, 0.040], 10, 8);
        const pipeMesh = markNamedPart(makeMesh('vent_valve_pipe', pipeGeo, matIron));
        animGroup.add(pipeMesh);
        pipeGeo.dispose();

        const gaugeHousingGeo = makeLatheProfile([
            [0, -0.028],
            [L.rGauge * 1.08, -0.028],
            [L.rGauge * 1.08, 0.024],
            [L.rGauge * 0.94, 0.032],
            [0, 0.032]
        ], 16);
        gaugeHousingGeo.rotateX(Math.PI * 0.5);
        const gaugeHousing = markNamedPart(makeMesh('vent_pressure_gauge', gaugeHousingGeo, matBrass));
        gaugeHousing.position.set(vx * 1.08, L.baseH + 0.28, vz * 1.08);
        gaugeHousing.rotation.y = Math.atan2(vx, vz);
        animGroup.add(gaugeHousing);
        gaugeHousingGeo.dispose();

        mountSurfaceDecal('vent_pressure_gauge_face', gaugeHousing, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });

        const wheelGeo = new THREE.TorusGeometry(0.062, 0.013, 8, 16);
        const wheelMesh = makeMesh('vent_valve_wheel', wheelGeo, matBrass);
        wheelMesh.position.set(vx * 1.02, L.baseH + 0.14, vz * 1.02 + 0.065);
        wheelMesh.rotation.y = Math.atan2(vx, vz) + 0.35;
        animGroup.add(wheelMesh);
        wheelGeo.dispose();
    }

    // Outer counter-rotating pivot: base whirlpool flipbook + surge arcs + rising helix bubbles
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.baseH + 0.02, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const swirlDiscGeo = new THREE.RingGeometry(0.08, L.rVentOuter * 1.06, lodSeg(24, 16));
    swirlDiscGeo.rotateX(-Math.PI * 0.5);
    const swirlDisc = markNamedPart(makeMesh('vfx_whirlpool_disc', swirlDiscGeo, matSwirlMask, false));
    swirlDisc.position.set(0, L.hasVentGrate ? L.ventCollarH - 0.01 : 0.012, 0);
    swirlDisc.userData.allowFloat = true;
    ringOuterPivot.add(swirlDisc);
    swirlDiscGeo.dispose();

    for (let a = 0; a < 3; a++) {
        const baseArcGeo = makeShockwaveRingGeo(L.rColumnBot * 0.92, L.rVentOuter * 1.04, 0.14, {
            radialSeg: 14, ringSeg: 3, waveCount: 3, waveAmp: 0.03, arcDeg: 102, startDeg: a * 120
        });
        const baseArc = makeMesh(`vfx_base_surge_arc_${a + 1}`, baseArcGeo, matFoamMask, false);
        baseArc.position.set(0, L.hasVentGrate ? L.ventCollarH + 0.02 : 0.04, 0);
        baseArc.userData.allowFloat = true;
        ringOuterPivot.add(baseArc);
        baseArcGeo.dispose();
    }

    // Sculpted rising double-helix vinyl bubbles (opaque glossy pearl — zero glTF BLEND sort pop)
    const bubbleTemplateGeo = makeSmoothBlob(1.0, { wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.06, freq: 2.2, scaleY: 0.94, seed: 17 });
    for (let b = 0; b < L.bubbleCount; b++) {
        const u = (b + 0.45) / (L.bubbleCount + 0.4);
        const strand = b % 2;
        const theta = u * Math.PI * 3.4 + strand * Math.PI;
        const rOrbit = THREE.MathUtils.lerp(L.rColumnBot * 0.82, L.rColumnTop * 0.98, u) + (strand === 0 ? 0.04 : -0.05);
        const yPos = (L.hasVentGrate ? L.ventCollarH + 0.06 : 0.08) + u * (L.streamH - 0.28);
        const rBubble = L.rBubbleMin + (L.rBubbleMax - L.rBubbleMin) * (0.35 + 0.65 * Math.sin(u * Math.PI) * (0.72 + (b % 3) * 0.14));
        const bubble = makeMesh(`vfx_bubble_${b + 1}`, bubbleTemplateGeo, matBubble, false);
        bubble.position.set(Math.cos(theta) * rOrbit, yPos, Math.sin(theta) * rOrbit);
        bubble.scale.set(rBubble, rBubble * 0.94, rBubble);
        bubble.rotation.set(0.2 * b, theta, 0.15 * strand);
        bubble.userData.allowFloat = true;
        ringOuterPivot.add(bubble);
    }
    bubbleTemplateGeo.dispose();

    // Inner counter-rotating pivot: twisting water column + 3 sector spiral ribbons + upper crest arcs
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.baseH + 0.04, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.9 }
    }));

    const colStartY = L.hasVentGrate ? L.ventCollarH - 0.02 : 0.01;
    const colH = Math.max(1.1, L.streamH - L.baseH - colStartY - 0.06);
    const columnGeo = makeErodedVortexGeo(L.rColumnBot, L.rColumnTop, colH, {
        radialSeg: lodSeg(20, 14), heightSeg: 10, twistTurns: 1.45, waistPinch: 0.14
    });
    const columnMesh = markNamedPart(makeMesh('vfx_bubble_column', columnGeo, matCurrentMask, false));
    columnMesh.position.set(0, colStartY, 0);
    columnMesh.userData.allowFloat = true;
    ringInnerPivot.add(columnMesh);
    columnGeo.dispose();

    for (let s = 0; s < 3; s++) {
        const startAng = (s / 3) * Math.PI * 2;
        const pts = [];
        const radii = [];
        const steps = 12;
        for (let k = 0; k <= steps; k++) {
            const t = k / steps;
            const ang = startAng + t * Math.PI * 1.15;
            const rSpan = THREE.MathUtils.lerp(L.rColumnBot * 1.08, L.rColumnTop * 1.14, t) + Math.sin(t * Math.PI) * 0.05;
            pts.push([Math.cos(ang) * rSpan, colStartY + 0.06 + t * (colH - 0.08), Math.sin(ang) * rSpan]);
            radii.push(0.022 + Math.sin(t * Math.PI) * 0.034);
        }
        const ribGeo = makeTaperedTube(pts, radii, 16, 5, { profile: 'ribbon', aspect: 2.2, vfxFadeEnds: true });
        const ribMesh = makeMesh(`vfx_spiral_ribbon_${s + 1}`, ribGeo, matFoamMask, false);
        ribMesh.userData.allowFloat = true;
        ringInnerPivot.add(ribMesh);
        ribGeo.dispose();
    }

    for (let c = 0; c < 3; c++) {
        const crestArcGeo = makeShockwaveRingGeo(L.rColumnTop * 0.72, L.rColumnTop * 1.16, 0.15, {
            radialSeg: 14, ringSeg: 3, waveCount: 4, waveAmp: 0.035, arcDeg: 100, startDeg: c * 120 + 25
        });
        const crestArc = makeMesh(`vfx_crest_arc_${c + 1}`, crestArcGeo, matFoamMask, false);
        crestArc.position.set(0, colStartY + colH - 0.10, 0);
        crestArc.userData.allowFloat = true;
        ringInnerPivot.add(crestArc);
        crestArcGeo.dispose();
    }

    // Bobbing buoyant pearl core (single BLEND halo shell pair) + upper foam crystal motes
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.07, bobHz: 1.05 }
    }));

    const orbGeo = makeSmoothBlob(L.rOrb, { wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.0, seed: 31 });
    const corePair = makeVolumetricShellPair('vfx_lift_core', orbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.74 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    floatPivot.add(corePair.group);
    orbGeo.dispose();

    const moteGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048, 0)));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_crest_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.28, (m % 2 === 0 ? 0.22 : -0.18), Math.sin(ma) * 0.28);
        mote.rotation.set(0.3, ma, 0.2);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('port_a', animGroup, [0, 0.02, 0], [Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthMesh, outerTrim], { name: 'col_vent_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_bubble_stream_bounds', type: 'capsule', parentNode: animGroup, layer: 'prop' });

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