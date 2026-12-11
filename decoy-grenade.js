// Asset: decoy_grenade | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// Tactical acoustic/holo decoy grenade ordnance with 4-stage silhouette, safety spoon, pull-ring, and spinning holo-beacon.
export const meta = {
    id: 'decoy_grenade',
    name: 'Tactical Decoy Grenade',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core', 'acoustic_decoy'],
    sceneTags: ['projectile', 'grenade', 'decoy', 'ordnance', 'tactical', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'stealth_slate', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.74, step: 0.06 },
        finCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasHoloRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Decoy', values: { colorway: 'tactical_olive', accentColor: '', bodyLength: 0.56, finCount: 4, hasHoloRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Micro-Decoy', values: { colorway: 'stealth_slate', accentColor: '', bodyLength: 0.44, finCount: 3, hasHoloRing: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Holo-Canister', values: { colorway: 'hazard_amber', accentColor: '', bodyLength: 0.74, finCount: 6, hasHoloRing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Active Beacon Mode', values: { colorway: 'stealth_slate', accentColor: '#00E5FF', bodyLength: 0.62, finCount: 4, hasHoloRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Six-Fin Hazard Shell', values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', bodyLength: 0.50, finCount: 6, hasHoloRing: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['flashbang_grenade', 'emp_micro_missile', 'smoke_canister_round', 'tactical_recon_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'stealth_slate', 'hazard_amber'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.44, 0.74, 0.56);
    const finCount = clampInt(options.finCount, 3, 6, 4);
    const hasHoloRing = options.hasHoloRing !== undefined ? Boolean(options.hasHoloRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, finCount, hasHoloRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical_olive: { body: '#4A5D43', radome: '#3B424B', metal: '#8E99A8', brass: '#D4A24C', grip: '#2D3239', dark: '#23282E', glass: '#8FD3F4', glow: '#00E5FF', stripe: '#E6B84C' },
        stealth_slate: { body: '#3D4654', radome: '#2B313B', metal: '#A8B4C2', brass: '#C49A48', grip: '#252930', dark: '#1D2127', glass: '#7CC6F2', glow: '#00E5FF', stripe: '#38BDF8' },
        hazard_amber: { body: '#C87D28', radome: '#3A414A', metal: '#9AA6B4', brass: '#D9A74A', grip: '#2C3138', dark: '#22262C', glass: '#A2DCF8', glow: '#FF9E2C', stripe: '#1E232A' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfL = bodyLength * 0.5 * S;
    const noseLen = 0.115 * S;
    const collarLen = 0.082 * S;
    const tailLen = 0.100 * S;
    const noseBaseZ = halfL - noseLen;
    const tailFrontZ = -halfL + tailLen;
    const canisterFrontZ = noseBaseZ + 0.014 * S;
    const canisterRearZ = tailFrontZ - 0.014 * S;

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL,
        noseLen,
        collarLen,
        tailLen,
        noseTipZ: halfL,
        noseBaseZ,
        collarCenterZ: noseBaseZ - collarLen * 0.36,
        canisterFrontZ,
        canisterRearZ,
        canisterMidZ: (canisterFrontZ + canisterRearZ) * 0.5,
        canisterLen: Math.max(0.14 * S, canisterFrontZ - canisterRearZ),
        tailFrontZ,
        tailTipZ: -halfL,
        coreZ: noseBaseZ + 0.028 * S,
        rBody: 0.072 * S,
        rWaist: 0.062 * S,
        rCollar: 0.084 * S,
        rNose: 0.056 * S,
        rTail: 0.046 * S,
        rHoloRing: 0.088 * S,
        finCount,
        hasHoloRing
    });

    const matBody = makeMat('mat_decoy_body', 'primary_surface', {
        color: pal.body, roughness: 0.46, metalness: 0.08,
        microKind: 'panel_lines', aoAxis: 'radial_y', weathering: 'subtle'
    });
    const matRadome = makeMat('mat_decoy_radome', 'secondary_trim', {
        color: pal.radome, roughness: 0.42, metalness: 0.16,
        aoAxis: 'radial_y'
    });
    const matMetal = makeMat('mat_decoy_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_decoy_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
        aoAxis: 'uniform'
    });
    const matGrip = makeMat('mat_decoy_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.82, metalness: 0.03,
        microKind: 'knurled_grip', aoAxis: 'radial_y'
    });
    const matDark = makeMat('mat_decoy_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.72, metalness: 0.14,
        aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_decoy_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.52, depthWrite: false,
        side: THREE.FrontSide, aoAxis: 'uniform'
    });
    const matCore = makeMat('mat_decoy_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
        nightUseAccent: true, aoAxis: 'uniform'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_decoy_body) matByName.mat_decoy_body.color.set(p.body);
        if (matByName.mat_decoy_radome) matByName.mat_decoy_radome.color.set(p.radome);
        if (matByName.mat_decoy_metal) matByName.mat_decoy_metal.color.set(p.metal);
        if (matByName.mat_decoy_brass) matByName.mat_decoy_brass.color.set(p.brass);
        if (matByName.mat_decoy_grip) matByName.mat_decoy_grip.color.set(p.grip);
        if (matByName.mat_decoy_dark) matByName.mat_decoy_dark.color.set(p.dark);
        if (matByName.mat_decoy_glass) matByName.mat_decoy_glass.color.set(p.glass);
        if (matByName.mat_decoy_core) {
            matByName.mat_decoy_core.color.set(g);
            setDayEmissive(matByName.mat_decoy_core, g, 0.42);
            setNightEmissive(matByName.mat_decoy_core, g, 1.60);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    // Stage 3 Primary: Contoured Canister Fuselage
    const z0 = L.canisterRearZ;
    const z1 = L.canisterFrontZ;
    const zSpan = z1 - z0;
    const canisterGeo = makeLatheProfile([
        [0, z0],
        [L.rTail * 0.96, z0],
        [L.rBody * 0.96, z0 + zSpan * 0.14],
        [L.rBody, z0 + zSpan * 0.28],
        [L.rWaist, z0 + zSpan * 0.48],
        [L.rWaist, z0 + zSpan * 0.56],
        [L.rBody, z0 + zSpan * 0.74],
        [L.rBody * 0.98, z0 + zSpan * 0.90],
        [L.rCollar * 0.82, z1],
        [0, z1]
    ], 20);
    canisterGeo.rotateX(Math.PI * 0.5);
    const canisterMesh = markNamedPart(makeMesh('proj_main_canister', canisterGeo, matBody));
    spinPivot.add(canisterMesh);
    canisterGeo.dispose();

    // Knurled Rubber Grip Sleeve around waist
    const gripLen = zSpan * 0.34;
    const gripGeo = makeLatheProfile([
        [L.rWaist * 0.96, -gripLen * 0.5],
        [L.rWaist + 0.008 * S, -gripLen * 0.44],
        [L.rWaist + 0.009 * S, gripLen * 0.44],
        [L.rWaist * 0.96, gripLen * 0.5]
    ], 18);
    gripGeo.rotateX(Math.PI * 0.5);
    const gripMesh = markNamedPart(makeMesh('proj_grip_sleeve', gripGeo, matGrip));
    gripMesh.position.set(0, 0, L.canisterMidZ);
    spinPivot.add(gripMesh);
    gripGeo.dispose();

    // Spiral acoustic conduit wire along mid canister
    const conduitPts = [];
    for (let k = 0; k <= 20; k++) {
        const t = k / 20;
        const ang = t * Math.PI * 3.5 + 0.4;
        const r = L.rWaist + 0.011 * S;
        conduitPts.push([Math.cos(ang) * r, Math.sin(ang) * r, L.canisterMidZ - gripLen * 0.42 + t * gripLen * 0.84]);
    }
    const conduitGeo = makeTaperedTube(conduitPts, 0.0045 * S, 20, 6, { profile: 'round' });
    spinPivot.add(markNamedPart(makeMesh('proj_conduit_wrap', conduitGeo, matBrass)));
    conduitGeo.dispose();

    // Clamping metal bands + rivets
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBody * 0.94, 0],
        [L.rBody + 0.008 * S, 0.004 * S],
        [L.rBody + 0.008 * S, 0.020 * S],
        [L.rBody * 0.94, 0.024 * S]
    ], 18));
    bandGeo.rotateX(Math.PI * 0.5);
    const bandZs = [z0 + zSpan * 0.20, z0 + zSpan * 0.78];
    for (let bi = 0; bi < bandZs.length; bi++) {
        const band = markNamedPart(makeMesh(`proj_clamp_band_${bi + 1}`, bandGeo, matMetal));
        band.position.set(0, 0, bandZs[bi] - 0.012 * S);
        spinPivot.add(band);
    }
    bandGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0052 * S, 0.009 * S, 8);
    for (let bi = 0; bi < bandZs.length; bi++) {
        for (let ri = 0; ri < 4; ri++) {
            const a = (ri * Math.PI) * 0.5 + Math.PI * 0.25;
            const rPos = L.rBody + 0.007 * S;
            const rivet = makeMesh(`proj_rivet_${bi * 4 + ri + 1}`, rivetGeo, matBrass);
            rivet.position.set(-Math.sin(a) * rPos, Math.cos(a) * rPos, bandZs[bi]);
            rivet.rotation.z = a;
            spinPivot.add(rivet);
        }
    }
    rivetGeo.dispose();

    // 4 Longitudinal bumper ribs (staggered at 45°/135°/225°/315° clear of +Y lever & ±X stencils)
    const ribLen = zSpan * 0.64;
    const ribGeo = makeRoundedBox(0.014 * S, 0.018 * S, ribLen, 0.004 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rRib = L.rBody - 0.002 * S;
        const rib = makeMesh(`proj_bumper_rib_${i + 1}`, ribGeo, matDark);
        rib.position.set(-Math.sin(a) * rRib, Math.cos(a) * rRib, L.canisterMidZ);
        rib.rotation.z = a;
        spinPivot.add(rib);
    }
    ribGeo.dispose();

    // Stage 2: Stepped Metallic Collar & Recessed Acoustic Speaker Vents
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.collarLen * 0.5],
        [L.rBody * 0.94, -L.collarLen * 0.5],
        [L.rCollar, -L.collarLen * 0.34],
        [L.rCollar * 1.02, L.collarLen * 0.28],
        [L.rNose * 1.18, L.collarLen * 0.5],
        [0, L.collarLen * 0.5]
    ], 18));
    collarGeo.rotateX(Math.PI * 0.5);
    const collarMesh = markNamedPart(makeMesh('proj_emitter_collar', collarGeo, matMetal));
    collarMesh.position.set(0, 0, L.collarCenterZ);
    spinPivot.add(collarMesh);
    collarGeo.dispose();

    const ventGeo = makeRecessedPanel(0.032 * S, 0.020 * S, 0.052 * S, 0.005 * S, 0.009 * S, 0.002 * S, { upAxis: '+y' });
    const ventGlowGeo = makeRoundedBox(0.016 * S, 0.006 * S, 0.032 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rVent = L.rCollar - 0.005 * S;
        const vent = makeMesh(`proj_collar_vent_${i + 1}`, ventGeo, matDark);
        vent.position.set(-Math.sin(a) * rVent, Math.cos(a) * rVent, L.collarCenterZ);
        vent.rotation.z = a;
        spinPivot.add(vent);

        const rGlow = L.rCollar - 0.002 * S;
        const vGlow = makeMesh(`proj_vent_led_${i + 1}`, ventGlowGeo, matCore, false);
        vGlow.position.set(-Math.sin(a) * rGlow, Math.cos(a) * rGlow, L.collarCenterZ);
        vGlow.rotation.z = a;
        spinPivot.add(vGlow);
    }
    ventGeo.dispose();
    ventGlowGeo.dispose();

    // Stage 1: Split Acoustic/Holo Nose Radome, Optic Lens & Forward Canards
    const radomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rNose * 1.14, 0],
        [L.rNose, L.noseLen * 0.24],
        [L.rNose * 0.94, L.noseLen * 0.52],
        [L.rNose * 0.78, L.noseLen * 0.72],
        [L.rNose * 0.62, L.noseLen * 0.76],
        [0, L.noseLen * 0.76]
    ], 18));
    radomeGeo.rotateX(Math.PI * 0.5);
    const radomeMesh = markNamedPart(makeMesh('proj_nose_radome', radomeGeo, matRadome));
    radomeMesh.position.set(0, 0, L.noseBaseZ);
    spinPivot.add(radomeMesh);
    radomeGeo.dispose();

    // Inner opaque emissive holo-emitter core inside nose dome
    const emitterCoreGeo = makeLatheProfile([
        [0, 0],
        [L.rNose * 0.44, 0],
        [L.rNose * 0.40, L.noseLen * 0.14],
        [L.rNose * 0.24, L.noseLen * 0.22],
        [0, L.noseLen * 0.24]
    ], 14);
    emitterCoreGeo.rotateX(Math.PI * 0.5);
    const emitterCore = markNamedPart(makeMesh('proj_nose_emitter_core', emitterCoreGeo, matCore, false));
    emitterCore.position.set(0, 0, L.noseBaseZ + L.noseLen * 0.72);
    spinPivot.add(emitterCore);
    emitterCoreGeo.dispose();

    // Outer glass seeker/holo dome cap
    const glassDomeGeo = makeLatheProfile([
        [L.rNose * 0.60, 0],
        [L.rNose * 0.56, L.noseLen * 0.10],
        [L.rNose * 0.42, L.noseLen * 0.21],
        [L.rNose * 0.20, L.noseLen * 0.27],
        [0, L.noseLen * 0.29]
    ], 16);
    glassDomeGeo.rotateX(Math.PI * 0.5);
    const glassDome = markNamedPart(makeMesh('proj_nose_glass_dome', glassDomeGeo, matGlass, false));
    glassDome.position.set(0, 0, L.noseBaseZ + L.noseLen * 0.71);
    spinPivot.add(glassDome);
    glassDomeGeo.dispose();

    // Forward nose shroud bezel ring
    const bezelGeo = makeLatheProfile([
        [L.rNose * 0.56, 0],
        [L.rNose * 0.84, 0.004 * S],
        [L.rNose * 0.78, 0.018 * S],
        [L.rNose * 0.56, 0.018 * S]
    ], 16);
    bezelGeo.rotateX(Math.PI * 0.5);
    const bezel = markNamedPart(makeMesh('proj_nose_bezel', bezelGeo, matBrass));
    bezel.position.set(0, 0, L.noseBaseZ + L.noseLen * 0.66);
    spinPivot.add(bezel);
    bezelGeo.dispose();

    // 4 Forward tactical canard/sensor blades
    const canardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.010 * S],
        [0.056 * S, -0.010 * S],
        [0.034 * S, 0.026 * S],
        [0.008 * S, 0.022 * S]
    ], 0.008 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.003 * S }));
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const canard = makeMesh(`proj_canard_fin_${i + 1}`, canardGeo, matMetal);
        canard.rotation.order = 'ZYX';
        canard.rotation.set(0, 0, a);
        canard.position.set(-Math.sin(a) * L.rNose * 0.92, Math.cos(a) * L.rNose * 0.92, L.noseBaseZ + 0.008 * S);
        spinPivot.add(canard);
    }
    canardGeo.dispose();

    // Iconic Grenade Fuze Housing, Safety Spoon Lever & Asymmetric Pull-Ring Pin (on +Y spine)
    const fuzeGeo = makeRoundedBox(0.044 * S, 0.036 * S, 0.058 * S, 0.007 * S, 2, 2.4);
    const fuzeMesh = markNamedPart(makeMesh('proj_fuze_housing', fuzeGeo, matMetal));
    fuzeMesh.position.set(0, L.rCollar + 0.008 * S, L.collarCenterZ + 0.006 * S);
    spinPivot.add(fuzeMesh);
    fuzeGeo.dispose();

    const leverRearZ = L.canisterRearZ + 0.036 * S;
    const leverFrontZ = L.collarCenterZ + 0.022 * S;
    const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [leverRearZ, L.rBody + 0.012 * S],
        [leverRearZ + 0.016 * S, L.rBody + 0.022 * S],
        [L.collarCenterZ - 0.036 * S, L.rCollar + 0.016 * S],
        [leverFrontZ, L.rCollar + 0.028 * S],
        [leverFrontZ + 0.010 * S, L.rCollar + 0.012 * S],
        [L.collarCenterZ - 0.028 * S, L.rCollar + 0.004 * S],
        [leverRearZ + 0.014 * S, L.rBody + 0.008 * S]
    ], 0.026 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S }));
    spinPivot.add(markNamedPart(makeMesh('proj_safety_lever', leverGeo, matMetal)));
    leverGeo.dispose();

    const pinLugGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.032 * S, 10);
    pinLugGeo.rotateZ(Math.PI * 0.5);
    const pinLug = markNamedPart(makeMesh('proj_pull_pin_lug', pinLugGeo, matBrass));
    pinLug.position.set(0.026 * S, L.rCollar + 0.012 * S, L.collarCenterZ + 0.008 * S);
    spinPivot.add(pinLug);
    pinLugGeo.dispose();

    const pullRingGeo = new THREE.TorusGeometry(0.026 * S, 0.0045 * S, 8, 18);
    const pullRing = markNamedPart(makeMesh('proj_pull_ring', pullRingGeo, matBrass));
    pullRing.position.set(0.056 * S, L.rCollar + 0.022 * S, L.collarCenterZ + 0.006 * S);
    pullRing.rotation.set(0.18, 0.35, -0.22);
    spinPivot.add(pullRing);
    pullRingGeo.dispose();

    // Tactical Hazard & Decoy Stencil Decals on unobstructed ±X flanks
    const matStencil = makeCanvasDecal('mat_decoy_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(0, 0, w, h * 0.22);
        ctx2d.fillRect(0, h * 0.78, w, h * 0.22);
        ctx2d.fillStyle = '#1B2026';
        for (let x = -h; x < w + h; x += 36) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 18, 0);
            ctx2d.lineTo(x + 4, h * 0.22);
            ctx2d.lineTo(x - 14, h * 0.22);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = 'rgba(20, 24, 30, 0.85)';
        ctx2d.fillRect(0, h * 0.26, w, h * 0.48);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DECOY-04', w * 0.5, h * 0.50, w * 0.88);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.15 });
    mountSurfaceDecal('proj_stencil_l', canisterMesh, matStencil, [0.095 * S, 0.048 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });
    mountSurfaceDecal('proj_stencil_r', canisterMesh, matStencil, [0.095 * S, 0.048 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });

    // Stage 4: Tapered Tailcone, Helical Stabilizer Fins & Recessed Rear Acoustic/Booster Nozzle
    const tailGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rTail * 0.86, 0],
        [L.rTail, L.tailLen * 0.35],
        [L.rBody * 0.90, L.tailLen],
        [0, L.tailLen]
    ], 18));
    tailGeo.rotateX(Math.PI * 0.5);
    const tailMesh = markNamedPart(makeMesh('proj_tail_cone', tailGeo, matRadome));
    tailMesh.position.set(0, 0, L.tailTipZ + 0.012 * S);
    spinPivot.add(tailMesh);
    tailGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.012 * S],
        [L.tailLen * 0.88, -0.010 * S],
        [L.tailLen * 0.74, 0.044 * S],
        [L.tailLen * 0.24, 0.064 * S],
        [0.004 * S, 0.048 * S]
    ], 0.009 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.004 * S }));
    for (let i = 0; i < L.finCount; i++) {
        const ang = (i / L.finCount) * Math.PI * 2 + Math.PI / L.finCount;
        const fin = markNamedPart(makeMesh(`proj_stab_fin_${i + 1}`, finGeo, matMetal));
        fin.rotation.order = 'ZYX';
        fin.rotation.set(0.07, 0, ang);
        fin.position.set(-Math.sin(ang) * L.rTail * 0.96, Math.cos(ang) * L.rTail * 0.96, L.tailTipZ + 0.018 * S);
        spinPivot.add(fin);
    }
    finGeo.dispose();

    const nozzleGeo = makeRecessedPanel(L.rTail * 1.56, L.rTail * 1.56, 0.036 * S, 0.009 * S, 0.020 * S, 0.004 * S);
    const nozzleMesh = markNamedPart(makeMesh('proj_rear_nozzle', nozzleGeo, matDark));
    nozzleMesh.rotation.y = Math.PI;
    nozzleMesh.position.set(0, 0, L.tailTipZ + 0.016 * S);
    spinPivot.add(nozzleMesh);
    nozzleGeo.dispose();

    const rearGlowGeo = new THREE.CylinderGeometry(L.rTail * 0.44, L.rTail * 0.44, 0.008 * S, 12);
    rearGlowGeo.rotateX(Math.PI * 0.5);
    const rearGlow = markNamedPart(makeMesh('proj_rear_emitter', rearGlowGeo, matCore, false));
    rearGlow.position.set(0, 0, L.tailTipZ + 0.012 * S);
    spinPivot.add(rearGlow);
    rearGlowGeo.dispose();

    // Optional Orbiting Holo-Decoy Beacon Ring (`core_pivot`)
    if (L.hasHoloRing) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.coreZ], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -32, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const holoRingGeo = new THREE.TorusGeometry(L.rHoloRing, 0.0065 * S, 8, 24);
        corePivot.add(markNamedPart(makeMesh('proj_holo_ring', holoRingGeo, matCore, false)));
        holoRingGeo.dispose();

        const nodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const node = makeMesh(`proj_holo_node_${i + 1}`, nodeGeo, matCore, false);
            node.position.set(Math.cos(a) * (L.rHoloRing + 0.006 * S), Math.sin(a) * (L.rHoloRing + 0.006 * S), 0);
            corePivot.add(node);
        }
        nodeGeo.dispose();
    }

    addSocket('nose_hit', animGroup, [0, 0, L.noseTipZ], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, L.tailTipZ], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_projectile_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}