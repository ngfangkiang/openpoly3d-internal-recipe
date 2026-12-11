// Asset: tactical_guided_missile | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// 4-stage precision guided ordnance: split radome/seeker + canards -> vented guidance collar & core_pivot -> conduit/lugs/hazard decals -> canted stabilizer fins & recessed ion thruster.

export const meta = {
    id: 'tactical_guided_missile',
    name: 'Tactical Guided Missile',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core', 'guided_ordnance'],
    sceneTags: ['projectile', 'missile', 'rocket', 'ordnance', 'scifi', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'arctic_intercept', 'crimson_striker', 'cyber_ion'] },
        warheadStyle: { type: 'select', group: 'structure', default: 'seeker_dome', options: ['seeker_dome', 'armor_piercing', 'ion_core'] },
        bodyLength: { type: 'number', group: 'proportion', default: 0.94, min: 0.72, max: 1.08, step: 0.06 },
        finCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 4, step: 1 },
        hasThrusterPlume: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Seeker', values: { colorway: 'tactical_olive', warheadStyle: 'seeker_dome', bodyLength: 0.94, finCount: 4, hasThrusterPlume: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Kinetic Dart', values: { colorway: 'arctic_intercept', warheadStyle: 'armor_piercing', bodyLength: 0.72, finCount: 3, hasThrusterPlume: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Striker Salvo', values: { colorway: 'crimson_striker', warheadStyle: 'seeker_dome', bodyLength: 1.08, finCount: 4, hasThrusterPlume: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ion Interceptor', values: { colorway: 'cyber_ion', warheadStyle: 'ion_core', bodyLength: 0.96, finCount: 4, hasThrusterPlume: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tri-Fin Plasma Lance', values: { colorway: 'arctic_intercept', warheadStyle: 'ion_core', bodyLength: 0.84, finCount: 3, hasThrusterPlume: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_rocket_launcher', 'cyber_missile_pod_turret', 'ion_exhaust_plume_vfx', 'military_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, makeVfxAlphaGradient, makeVolumetricShellPair,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'arctic_intercept', 'crimson_striker', 'cyber_ion'], 'tactical_olive');
    const warheadStyle = pick(options.warheadStyle, ['seeker_dome', 'armor_piercing', 'ion_core'], 'seeker_dome');
    const bodyLength = clamp(options.bodyLength, 0.72, 1.08, 0.94);
    const finCount = clampInt(options.finCount, 3, 4, 4);
    const hasThrusterPlume = options.hasThrusterPlume !== undefined ? Boolean(options.hasThrusterPlume) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, warheadStyle, bodyLength, finCount, hasThrusterPlume, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical_olive: { body: '#4D5D4E', radome: '#D98A2B', metal: '#8E99A6', dark: '#2E343C', brass: '#D4A24C', glow: '#FF9E2C', stripe: '#F2C14E' },
        arctic_intercept: { body: '#DDE5EC', radome: '#2F6FD6', metal: '#9AA6B4', dark: '#363E4A', brass: '#C8A45D', glow: '#00E5FF', stripe: '#2F6FD6' },
        crimson_striker: { body: '#B8333E', radome: '#2B3038', metal: '#A9B5C2', dark: '#2B3038', brass: '#E2B44F', glow: '#FF4F2B', stripe: '#FFF2D6' },
        cyber_ion: { body: '#3B4252', radome: '#00B8D4', metal: '#B8C4D0', dark: '#242933', brass: '#D4A24C', glow: '#00E5FF', stripe: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;

    const totalLen = bodyLength * S;
    const halfL = totalLen * 0.5;
    const noseLen = 0.21 * S;
    const nozzleLen = 0.085 * S;
    const L = strictLayout({
        S,
        totalLen,
        halfL,
        noseLen,
        nozzleLen,
        bodyStartZ: -halfL + nozzleLen,
        bodyEndZ: halfL - noseLen,
        rBody: 0.056 * S,
        rCollar: 0.064 * S,
        rTail: 0.044 * S,
        rNozzle: 0.048 * S,
        rCoreRing: 0.068 * S,
        finLen: 0.19 * S,
        finSpan: 0.115 * S,
        canardLen: 0.088 * S,
        canardSpan: 0.052 * S,
        plumeLen: 0.20 * S
    });

    const matBody = makeMat('mat_missile_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.14,
        microKind: 'panel_lines', aoAxis: 'radial_y'
    });
    const matRadome = makeMat('mat_missile_radome', 'secondary_trim', {
        color: pal.radome, roughness: 0.38, metalness: 0.10, aoAxis: 'radial_y'
    });
    const matMetal = makeMat('mat_missile_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56,
        hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matDark = makeMat('mat_missile_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.78, metalness: 0.06,
        microKind: 'rubber', aoAxis: 'uniform'
    });
    const matBrass = makeMat('mat_missile_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54,
        hdrMetalness: 0.88, aoAxis: 'uniform'
    });
    const matGlass = makeMat('mat_missile_optic', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.50, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_missile_core', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matDecal = makeCanvasDecal('mat_missile_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E232A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0);
            ctx2d.lineTo(i * 64 + 30, 0);
            ctx2d.lineTo(i * 64 + 6, h * 0.34);
            ctx2d.lineTo(i * 64 - 24, h * 0.34);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MK-7 // LIVE', w * 0.5, h * 0.68, w * 0.90);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(w * 0.08, h * 0.80, w * 0.84, h * 0.10);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        if (matByName.mat_missile_body) matByName.mat_missile_body.color.set(p.body);
        if (matByName.mat_missile_radome) matByName.mat_missile_radome.color.set(p.radome);
        if (matByName.mat_missile_metal) matByName.mat_missile_metal.color.set(p.metal);
        if (matByName.mat_missile_dark) matByName.mat_missile_dark.color.set(p.dark);
        if (matByName.mat_missile_brass) matByName.mat_missile_brass.color.set(p.brass);
        if (matByName.mat_missile_core) {
            matByName.mat_missile_core.color.set(p.glow);
            setDayEmissive(matByName.mat_missile_core, p.glow, 0.45);
            setNightEmissive(matByName.mat_missile_core, p.glow, 1.65);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: roleProfile.idleMotion.spinRpm || 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Stage 3: Sculpted Multi-Step Fuselage
    const fuselageGeo = makeLatheProfile([
        [0, L.bodyStartZ],
        [L.rTail, L.bodyStartZ],
        [L.rBody * 0.94, L.bodyStartZ + 0.08 * S],
        [L.rBody, L.bodyStartZ + 0.18 * S],
        [L.rBody * 1.03, 0],
        [L.rBody * 0.98, L.bodyEndZ - 0.11 * S],
        [L.rBody * 1.05, L.bodyEndZ - 0.06 * S],
        [L.rBody * 1.02, L.bodyEndZ],
        [0, L.bodyEndZ]
    ], 18);
    fuselageGeo.rotateX(Math.PI * 0.5);
    const fuselage = markNamedPart(makeMesh('missile_fuselage', fuselageGeo, matBody));
    spinPivot.add(fuselage);
    fuselageGeo.dispose();

    // Stage 1: Warhead / Tip (3 Distinct Profiles)
    const noseBaseZ = L.bodyEndZ - 0.01 * S;
    if (warheadStyle === 'seeker_dome') {
        const radomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rBody * 1.02, 0],
            [L.rBody * 0.96, L.noseLen * 0.34],
            [L.rBody * 0.72, L.noseLen * 0.68],
            [L.rBody * 0.46, L.noseLen * 0.84],
            [0, L.noseLen * 0.84]
        ], 18));
        radomeGeo.rotateX(Math.PI * 0.5);
        const radome = markNamedPart(makeMesh('missile_nose_radome', radomeGeo, matRadome));
        radome.position.set(0, 0, noseBaseZ);
        spinPivot.add(radome);
        radomeGeo.dispose();

        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBody * 0.32, 0],
            [L.rBody * 0.50, 0],
            [L.rBody * 0.44, 0.022 * S],
            [L.rBody * 0.30, 0.024 * S],
            [L.rBody * 0.30, 0.008 * S]
        ], 16));
        bezelGeo.rotateX(Math.PI * 0.5);
        const bezel = markNamedPart(makeMesh('missile_seeker_bezel', bezelGeo, matMetal));
        bezel.position.set(0, 0, noseBaseZ + L.noseLen * 0.78);
        spinPivot.add(bezel);
        bezelGeo.dispose();

        const eyeGeo = makeLatheProfile([
            [0, 0], [L.rBody * 0.25, 0], [L.rBody * 0.22, 0.018 * S], [0, 0.024 * S]
        ], 14);
        eyeGeo.rotateX(Math.PI * 0.5);
        const seekerEye = markNamedPart(makeMesh('missile_seeker_eye', eyeGeo, matGlow, false));
        seekerEye.position.set(0, 0, noseBaseZ + L.noseLen * 0.82);
        spinPivot.add(seekerEye);
        eyeGeo.dispose();

        const domeGeo = makeLatheProfile([
            [L.rBody * 0.38, 0],
            [L.rBody * 0.35, 0.022 * S],
            [L.rBody * 0.22, 0.042 * S],
            [0, 0.050 * S]
        ], 16);
        domeGeo.rotateX(Math.PI * 0.5);
        const seekerDome = markNamedPart(makeMesh('missile_seeker_dome', domeGeo, matGlass, false));
        seekerDome.position.set(0, 0, noseBaseZ + L.noseLen * 0.80);
        spinPivot.add(seekerDome);
        domeGeo.dispose();
    } else if (warheadStyle === 'armor_piercing') {
        const shroudGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBody * 1.02, 0], [L.rBody * 0.82, L.noseLen * 0.45],
            [L.rBody * 0.52, L.noseLen * 0.52], [0, L.noseLen * 0.52]
        ], 8));
        shroudGeo.rotateX(Math.PI * 0.5);
        const shroud = markNamedPart(makeMesh('missile_ap_shroud', shroudGeo, matRadome));
        shroud.position.set(0, 0, noseBaseZ);
        spinPivot.add(shroud);
        shroudGeo.dispose();

        const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [L.rBody * 0.48, 0], [L.rBody * 0.36, L.noseLen * 0.30],
            [L.rBody * 0.14, L.noseLen * 0.55], [0, L.noseLen * 0.66]
        ], 6)), 0.16);
        spikeGeo.rotateX(Math.PI * 0.5);
        const spike = markNamedPart(makeMesh('missile_ap_penetrator', spikeGeo, matMetal));
        spike.position.set(0, 0, noseBaseZ + L.noseLen * 0.44);
        spinPivot.add(spike);
        spikeGeo.dispose();

        const apRingGeo = makeLatheProfile([
            [L.rBody * 0.46, 0], [L.rBody * 0.60, 0.008 * S], [L.rBody * 0.56, 0.026 * S], [L.rBody * 0.42, 0.028 * S]
        ], 12);
        apRingGeo.rotateX(Math.PI * 0.5);
        const apRing = markNamedPart(makeMesh('missile_ap_collar', apRingGeo, matBrass));
        apRing.position.set(0, 0, noseBaseZ + L.noseLen * 0.45);
        spinPivot.add(apRing);
        apRingGeo.dispose();
    } else {
        const baseCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBody * 1.02, 0], [L.rBody * 0.84, L.noseLen * 0.34], [0, L.noseLen * 0.34]
        ], 14));
        baseCapGeo.rotateX(Math.PI * 0.5);
        const baseCap = markNamedPart(makeMesh('missile_ion_mount', baseCapGeo, matRadome));
        baseCap.position.set(0, 0, noseBaseZ);
        spinPivot.add(baseCap);
        baseCapGeo.dispose();

        const crystalGeo = makeFaceted(makeLatheProfile([
            [0, 0], [L.rBody * 0.46, 0.025 * S], [L.rBody * 0.36, L.noseLen * 0.45], [0, L.noseLen * 0.64]
        ], 6));
        crystalGeo.rotateX(Math.PI * 0.5);
        const crystal = markNamedPart(makeMesh('missile_ion_crystal', crystalGeo, matGlow, false));
        crystal.position.set(0, 0, noseBaseZ + L.noseLen * 0.28);
        spinPivot.add(crystal);
        crystalGeo.dispose();

        const vialGeo = makeLatheProfile([
            [L.rBody * 0.68, 0], [L.rBody * 0.62, L.noseLen * 0.36],
            [L.rBody * 0.34, L.noseLen * 0.64], [0, L.noseLen * 0.72]
        ], 16);
        vialGeo.rotateX(Math.PI * 0.5);
        const vial = markNamedPart(makeMesh('missile_ion_vial', vialGeo, matGlass, false));
        vial.position.set(0, 0, noseBaseZ + L.noseLen * 0.28);
        spinPivot.add(vial);
        vialGeo.dispose();

        const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [L.noseLen * 0.56, 0.008 * S], [L.noseLen * 0.64, -0.012 * S],
            [L.noseLen * 0.24, -0.014 * S], [0, -0.016 * S]
        ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S }));
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2;
            const prong = makeMesh(`missile_ion_prong_${i + 1}`, prongGeo, matMetal);
            prong.rotation.order = 'ZYX';
            prong.rotation.set(0, 0, ang);
            prong.position.set(Math.cos(ang) * L.rBody * 0.74, Math.sin(ang) * L.rBody * 0.74, noseBaseZ + L.noseLen * 0.26);
            spinPivot.add(prong);
        }
        prongGeo.dispose();
    }

    // Stage 2: Guidance Collar, Recessed Cooling Vents & Canards
    const collarZ = L.bodyEndZ - 0.055 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBody * 0.96, 0],
        [L.rCollar, 0.012 * S],
        [L.rCollar * 1.03, 0.042 * S],
        [L.rCollar, 0.068 * S],
        [L.rBody * 0.96, 0.078 * S]
    ], 16));
    collarGeo.rotateX(Math.PI * 0.5);
    const collar = markNamedPart(makeMesh('missile_guidance_collar', collarGeo, matMetal));
    collar.position.set(0, 0, collarZ);
    spinPivot.add(collar);
    collarGeo.dispose();

    const ventGeo = makeRecessedPanel(0.024 * S, 0.016 * S, 0.046 * S, 0.004 * S, 0.008 * S, 0.002 * S, { upAxis: '+y' });
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const vent = makeMesh(`missile_cooling_vent_${i + 1}`, ventGeo, matDark);
        vent.position.set(Math.cos(ang) * L.rCollar * 0.96, Math.sin(ang) * L.rCollar * 0.96, collarZ + 0.038 * S);
        vent.rotation.z = ang - Math.PI * 0.5;
        spinPivot.add(vent);
    }
    ventGeo.dispose();

    const canardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [L.canardLen, 0], [L.canardLen * 0.30, L.canardSpan], [0, L.canardSpan * 0.58]
    ], 0.009 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S }));
    for (let i = 0; i < finCount; i++) {
        const ang = (i / finCount) * Math.PI * 2 + Math.PI * 0.25;
        const canard = markNamedPart(makeMesh(`missile_canard_${i + 1}`, canardGeo, matRadome));
        canard.rotation.order = 'ZYX';
        canard.rotation.set(0.05, 0, ang);
        canard.position.set(Math.cos(ang) * L.rBody * 0.88, Math.sin(ang) * L.rBody * 0.88, collarZ + 0.048 * S);
        spinPivot.add(canard);
    }
    canardGeo.dispose();

    // Stage 2B: Counter-Rotating Energy Telemetry Core Pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, collarZ - 0.024 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -32, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreRingGeo = new THREE.TorusGeometry(L.rCoreRing, 0.0055 * S, 8, 20);
    corePivot.add(markNamedPart(makeMesh('missile_core_ring', coreRingGeo, matGlow, false)));
    coreRingGeo.dispose();

    const nodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0));
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5;
        const node = makeMesh(`missile_core_node_${i + 1}`, nodeGeo, matBrass);
        node.position.set(Math.cos(a) * L.rCoreRing, Math.sin(a) * L.rCoreRing, 0);
        corePivot.add(node);
    }
    nodeGeo.dispose();

    // Stage 3B: Fuselage Barrel Bands, Avionics Conduit, Harness & Launch Lugs
    const bandGeo = makeLatheProfile([
        [L.rBody * 0.98, 0], [L.rBody * 1.12, 0.005 * S], [L.rBody * 1.12, 0.024 * S], [L.rBody * 0.98, 0.029 * S]
    ], 16);
    bandGeo.rotateX(Math.PI * 0.5);
    for (const [bi, bz] of [[1, -0.14 * S], [2, 0.11 * S]]) {
        const band = makeMesh(`missile_fuselage_band_${bi}`, bandGeo, matMetal);
        band.position.set(0, 0, bz);
        spinPivot.add(band);
    }
    bandGeo.dispose();

    const conduitLen = (L.bodyEndZ - L.bodyStartZ) * 0.62;
    const conduitGeo = makeRoundedBox(0.018 * S, 0.016 * S, conduitLen, 0.004 * S, 2, 2.3);
    const conduitTop = markNamedPart(makeMesh('missile_avionics_spine', conduitGeo, matDark));
    conduitTop.position.set(0, L.rBody * 0.94, -0.02 * S);
    spinPivot.add(conduitTop);
    const conduitBot = makeMesh('missile_ventral_conduit', conduitGeo, matDark);
    conduitBot.position.set(0, -L.rBody * 0.94, -0.02 * S);
    spinPivot.add(conduitBot);
    conduitGeo.dispose();

    const lugGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.036 * S, 0.004 * S, 2, 2.4);
    for (const [li, lz] of [[1, -0.11 * S], [2, 0.09 * S]]) {
        const lug = makeMesh(`missile_rail_lug_${li}`, lugGeo, matBrass);
        lug.position.set(0, L.rBody + 0.014 * S, lz);
        spinPivot.add(lug);
    }
    lugGeo.dispose();

    const wirePts = [];
    for (let k = 0; k <= 18; k++) {
        const t = k / 18;
        const ang = t * Math.PI * 4;
        const r = L.rBody + 0.004 * S;
        wirePts.push([Math.cos(ang) * r, Math.sin(ang) * r, -0.20 * S + t * 0.06 * S]);
    }
    const wireGeo = makeTaperedTube(wirePts, 0.0045 * S, 18, 6, { profile: 'strap' });
    spinPivot.add(markNamedPart(makeMesh('missile_sensor_harness', wireGeo, matBrass)));
    wireGeo.dispose();

    mountSurfaceDecal('missile_stencil_l', fuselage, matDecal, [0.16 * S, 0.062 * S], {
        face: '+x', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });
    mountSurfaceDecal('missile_stencil_r', fuselage, matDecal, [0.16 * S, 0.062 * S], {
        face: '-x', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });

    // Stage 4: Stabilizer Fins, Root Fairings, Recessed Thruster Bell & Plume
    const tailCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rTail * 0.96, 0],
        [L.rBody * 1.04, 0.015 * S],
        [L.rBody * 1.06, 0.060 * S],
        [L.rBody * 0.96, 0.075 * S]
    ], 16));
    tailCollarGeo.rotateX(Math.PI * 0.5);
    const tailCollar = markNamedPart(makeMesh('missile_tail_collar', tailCollarGeo, matDark));
    tailCollar.position.set(0, 0, L.bodyStartZ + 0.02 * S);
    spinPivot.add(tailCollar);
    tailCollarGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0],
        [L.finLen, 0],
        [L.finLen * 0.36, L.finSpan],
        [0.012 * S, L.finSpan * 0.92],
        [-0.014 * S, L.finSpan * 0.28]
    ], 0.011 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S }));
    const fairingGeo = makeRoundedBox(0.022 * S, 0.018 * S, L.finLen * 0.92, 0.005 * S, 2, 2.3);
    for (let i = 0; i < finCount; i++) {
        const ang = (i / finCount) * Math.PI * 2 + Math.PI * 0.25;
        const fin = markNamedPart(makeMesh(`missile_stabilizer_fin_${i + 1}`, finGeo, i % 2 === 0 ? matMetal : matRadome));
        fin.rotation.order = 'ZYX';
        fin.rotation.set(0.055, 0, ang);
        fin.position.set(Math.cos(ang) * L.rTail * 0.94, Math.sin(ang) * L.rTail * 0.94, L.bodyStartZ + 0.018 * S);
        spinPivot.add(fin);

        const fairing = makeMesh(`missile_fin_fairing_${i + 1}`, fairingGeo, matDark);
        fairing.position.set(Math.cos(ang) * L.rTail * 1.04, Math.sin(ang) * L.rTail * 1.04, L.bodyStartZ + 0.095 * S);
        fairing.rotation.z = ang - Math.PI * 0.5;
        spinPivot.add(fairing);
    }
    finGeo.dispose();
    fairingGeo.dispose();

    const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNozzle * 0.72, 0],
        [L.rNozzle, 0],
        [L.rNozzle * 0.92, L.nozzleLen * 0.45],
        [L.rTail * 1.02, L.nozzleLen],
        [L.rTail * 0.70, L.nozzleLen],
        [L.rNozzle * 0.56, L.nozzleLen * 0.35],
        [L.rNozzle * 0.72, 0]
    ], 18));
    nozzleGeo.rotateX(Math.PI * 0.5);
    const nozzle = markNamedPart(makeMesh('missile_thruster_bell', nozzleGeo, matMetal));
    nozzle.position.set(0, 0, -L.halfL);
    spinPivot.add(nozzle);
    nozzleGeo.dispose();

    const throatGeo = makeLatheProfile([
        [0, 0], [L.rNozzle * 0.58, 0], [L.rNozzle * 0.50, 0.022 * S], [0, 0.026 * S]
    ], 14);
    throatGeo.rotateX(-Math.PI * 0.5);
    const throat = markNamedPart(makeMesh('missile_thruster_core', throatGeo, matGlow, false));
    throat.position.set(0, 0, -L.halfL + L.nozzleLen * 0.55);
    spinPivot.add(throat);
    throatGeo.dispose();

    if (hasThrusterPlume) {
        const plumeTex = makeVfxAlphaGradient('stylized_flame', { size: 128, colorRamp: roleProfile.colorRamp4 });
        const matPlumeHalo = makeMat('mat_missile_plume', 'emissive_core', {
            color: pal.glow, map: plumeTex, alphaTest: 0.35, transparent: false,
            roughness: 0.20, metalness: 0.0, side: THREE.DoubleSide,
            emissive: pal.glow, emissiveIntensity: nightMode ? 1.50 : 0.85,
            dayEmissive: pal.glow, dayEmissiveIntensity: 0.85,
            nightEmissive: pal.glow, nightEmissiveIntensity: 1.50, nightUseAccent: true
        });
        const plumeGeo = makeLatheProfile([
            [0, 0], [L.rNozzle * 0.16, L.plumeLen * 0.20],
            [L.rNozzle * 0.58, L.plumeLen * 0.74], [L.rNozzle * 0.52, L.plumeLen], [0, L.plumeLen]
        ], 14);
        plumeGeo.rotateX(Math.PI * 0.5);
        const plumePair = makeVolumetricShellPair('missile_exhaust_plume', plumeGeo, matGlow, matPlumeHalo, {
            coreScale: 0.62, gltfSafeOpaqueCore: true
        });
        plumePair.group.position.set(0, 0, -L.halfL - L.plumeLen + 0.03 * S);
        spinPivot.add(plumePair.group);
        plumeGeo.dispose();
    }

    const noseTipZ = noseBaseZ + (warheadStyle === 'armor_piercing' ? L.noseLen * 1.10 : L.noseLen * 1.05);
    addSocket('nose_hit', animGroup, [0, 0, noseTipZ], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, -L.halfL], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_missile_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}