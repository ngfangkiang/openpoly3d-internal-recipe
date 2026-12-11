// Asset: tactical_flashbang | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// Archetype: projectile_ammo (#7) | Rig: projectile_flight | Pivot: center (+Z flight)
// 4-Stage Precision Ordinance: Fuze/Spoon/Pin -> Neck/Core -> Fluted Vented Canister -> Stabilized Base Cap

export const meta = {
    id: 'tactical_flashbang',
    name: 'Tactical Flashbang Canister',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core', 'throwable_ordnance'],
    sceneTags: ['projectile', 'flashbang', 'grenade', 'tactical', 'scifi_trooper', 'ordnance', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'swat_slate', 'hazard_yellow', 'arctic_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canisterLength: { type: 'number', group: 'proportion', default: 0.46, min: 0.40, max: 0.58, step: 0.03 },
        ventRows: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasBumperRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Olive M84', values: { colorway: 'tactical_olive', accentColor: '', canisterLength: 0.46, ventRows: 2, hasBumperRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sub-Flash', values: { colorway: 'swat_slate', accentColor: '', canisterLength: 0.40, ventRows: 1, hasBumperRings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Riot Stun', values: { colorway: 'hazard_yellow', accentColor: '', canisterLength: 0.58, ventRows: 3, hasBumperRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Armed Night Charge', values: { colorway: 'swat_slate', accentColor: '#00E5FF', canisterLength: 0.49, ventRows: 2, hasBumperRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Sleek Canister', values: { colorway: 'arctic_white', accentColor: '#FF9E2C', canisterLength: 0.52, ventRows: 3, hasBumperRings: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_smoke_grenade', 'tactical_frag_grenade', 'tactical_emp_mine', 'tactical_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, inferPropVfxRoleProfile,
        makeLatheProfile, makeBeveledExtrude, makeRecessedPanel, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'swat_slate', 'hazard_yellow', 'arctic_white'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canisterLength = clamp(options.canisterLength, 0.40, 0.58, 0.46);
    const ventRows = clampInt(options.ventRows, 1, 3, 2);
    const hasBumperRings = options.hasBumperRings !== undefined ? Boolean(options.hasBumperRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, canisterLength, ventRows, hasBumperRings, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical_olive: { body: '#4D5D46', rubber: '#2E333B', grip: '#3A414A', steel: '#8B96A4', brass: '#D4A24C', stripe: '#F2C94C', glow: '#00E5FF' },
        swat_slate: { body: '#3C4654', rubber: '#252A32', grip: '#2F3640', steel: '#A8B4C2', brass: '#C99A44', stripe: '#3B82F6', glow: '#00E5FF' },
        hazard_yellow: { body: '#D9A426', rubber: '#2B2F36', grip: '#3A3F47', steel: '#9AA6B4', brass: '#E0B454', stripe: '#1F2329', glow: '#FF9E2C' },
        arctic_white: { body: '#DCE4EC', rubber: '#39424E', grip: '#4D5766', steel: '#B8C4D0', brass: '#D4A24C', stripe: '#FF6B35', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bodyL = canisterLength * S;
    const halfBodyL = bodyL * 0.5;
    const fuzeL = 0.115 * S;
    const capL = 0.055 * S;
    const L = strictLayout({
        S,
        bodyL,
        halfBodyL,
        fuzeL,
        capL,
        rBody: 0.088 * S,
        rWaist: 0.078 * S,
        rNeck: 0.044 * S,
        rFuze: 0.036 * S,
        rCap: 0.076 * S,
        rBumper: 0.104 * S,
        rPinRing: 0.038 * S,
        rCore: 0.056 * S,
        fuzeBaseZ: halfBodyL,
        noseTipZ: halfBodyL + fuzeL + 0.018 * S,
        tailTipZ: -halfBodyL - capL - 0.012 * S
    });

    const matBody = makeMat('mat_fb_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.12, hdrMetalness: 0.25, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_fb_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matGrip = makeMat('mat_fb_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'knurled_grip', aoAxis: 'radial_y'
    });
    const matSteel = makeMat('mat_fb_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_fb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_fb_glass', 'glass_clear', {
        color: '#9BE4FF', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.62, depthWrite: false
    });
    const matCore = makeMat('mat_fb_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_fb_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(0, 0, w, h * 0.18);
        ctx2d.fillRect(0, h * 0.82, w, h * 0.18);
        ctx2d.fillStyle = '#1B1F24';
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 28, 0);
            ctx2d.lineTo(i * 28 + 14, 0);
            ctx2d.lineTo(i * 28 + 4, h * 0.18);
            ctx2d.lineTo(i * 28 - 10, h * 0.18);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('M84 STUN', w * 0.5, h * 0.44, w * 0.86);
        ctx2d.font = 'bold 18px monospace';
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillText('FLASH // 175dB', w * 0.5, h * 0.68, w * 0.86);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fb_body) matByName.mat_fb_body.color.set(p.body);
        if (matByName.mat_fb_rubber) matByName.mat_fb_rubber.color.set(p.rubber);
        if (matByName.mat_fb_grip) matByName.mat_fb_grip.color.set(p.grip);
        if (matByName.mat_fb_steel) matByName.mat_fb_steel.color.set(p.steel);
        if (matByName.mat_fb_brass) matByName.mat_fb_brass.color.set(p.brass);
        if (matByName.mat_fb_core) {
            matByName.mat_fb_core.color.set(g);
            setDayEmissive(matByName.mat_fb_core, g, 0.35);
            setNightEmissive(matByName.mat_fb_core, g, 1.65);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    // Stage 3: Main Canister Hull & Mid-Body Grip
    const bodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.halfBodyL],
        [L.rCap * 0.94, -L.halfBodyL],
        [L.rBody, -L.halfBodyL + 0.028 * S],
        [L.rBody, -L.halfBodyL * 0.42],
        [L.rWaist, -L.halfBodyL * 0.32],
        [L.rWaist, L.halfBodyL * 0.32],
        [L.rBody, L.halfBodyL * 0.42],
        [L.rBody, L.halfBodyL - 0.028 * S],
        [L.rNeck * 1.38, L.halfBodyL],
        [0, L.halfBodyL]
    ], 18), 0.12);
    bodyGeo.rotateX(Math.PI * 0.5);
    const bodyMesh = markNamedPart(makeMesh('fb_main_canister', bodyGeo, matBody));
    spinPivot.add(bodyMesh);
    bodyGeo.dispose();

    const gripBandGeo = makeLatheProfile([
        [L.rWaist * 0.96, -L.halfBodyL * 0.28],
        [L.rWaist * 1.07, -L.halfBodyL * 0.24],
        [L.rWaist * 1.07, L.halfBodyL * 0.24],
        [L.rWaist * 0.96, L.halfBodyL * 0.28]
    ], 18);
    gripBandGeo.rotateX(Math.PI * 0.5);
    const gripBand = markNamedPart(makeMesh('fb_knurled_grip_band', gripBandGeo, matGrip));
    spinPivot.add(gripBand);
    gripBandGeo.dispose();

    const trimRingGeo = makeLatheProfile([
        [L.rWaist * 0.98, 0],
        [L.rBody * 1.03, 0.004 * S],
        [L.rBody * 1.03, 0.016 * S],
        [L.rWaist * 0.98, 0.020 * S]
    ], 16);
    trimRingGeo.rotateX(Math.PI * 0.5);
    for (const [idx, zPos] of [[1, -L.halfBodyL * 0.38], [2, L.halfBodyL * 0.38 - 0.020 * S]]) {
        const ring = makeMesh(`fb_brass_band_${idx}`, trimRingGeo, matBrass);
        ring.position.set(0, 0, zPos);
        spinPivot.add(ring);
    }
    trimRingGeo.dispose();

    const ribGeo = makeRoundedBox(0.014 * S, 0.012 * S, L.bodyL * 0.56, 0.003 * S, 1, 2.4);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const rib = makeMesh(`fb_canister_rib_${i + 1}`, ribGeo, matSteel);
        rib.position.set(Math.cos(a) * (L.rWaist * 1.04), Math.sin(a) * (L.rWaist * 1.04), 0);
        rib.rotation.z = a - Math.PI * 0.5;
        spinPivot.add(rib);
    }
    ribGeo.dispose();

    // Recessed Flash-Port Vent Rows
    const portGeo = makeRecessedPanel(0.028 * S, 0.036 * S, 0.018 * S, 0.005 * S, 0.010 * S, 0.002 * S);
    const rowOffsets = ventRows === 1 ? [0] : ventRows === 2 ? [-0.26, 0.26] : [-0.36, 0, 0.36];
    for (let rIdx = 0; rIdx < rowOffsets.length; rIdx++) {
        const zRow = rowOffsets[rIdx] * L.halfBodyL;
        const rHost = Math.abs(rowOffsets[rIdx]) < 0.2 ? L.rWaist * 1.03 : L.rBody * 0.96;
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const port = makeMesh(`fb_flash_port_r${rIdx + 1}_${i + 1}`, portGeo, matSteel);
            port.position.set(Math.cos(a) * rHost, Math.sin(a) * rHost, zRow);
            port.rotation.set(Math.PI * 0.5, 0, a - Math.PI * 0.5);
            spinPivot.add(port);
        }
    }
    portGeo.dispose();

    // Tactical Stencil Decals on Unobstructed Outer Flanks
    mountSurfaceDecal('fb_stencil_left', gripBand, matStencil, [0.11 * S, 0.056 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });
    mountSurfaceDecal('fb_stencil_right', gripBand, matStencil, [0.11 * S, 0.056 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });

    // Optional Hex Rubber Shock-Bumper Rings
    if (hasBumperRings) {
        const hexOuter = [];
        const hexInner = [];
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            hexOuter.push([Math.cos(a) * L.rBumper, Math.sin(a) * L.rBumper]);
            hexInner.push([Math.cos(a) * (L.rBody * 0.88), Math.sin(a) * (L.rBody * 0.88)]);
        }
        const bumperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexOuter, 0.038 * S, 0.006 * S, {
            axis: 'z', cornerRadius: 0.014 * S, holes: [hexInner]
        }), 0.10);
        for (const [tag, zPos] of [['front', L.halfBodyL - 0.058 * S], ['rear', -L.halfBodyL + 0.058 * S]]) {
            const bumper = markNamedPart(makeMesh(`fb_bumper_ring_${tag}`, bumperGeo, matRubber));
            bumper.position.set(0, 0, zPos);
            spinPivot.add(bumper);
        }
        bumperGeo.dispose();
    }

    // Stage 2: Sculpted Neck Collar & Energy Flash Core
    const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rNeck * 1.48, 0],
        [L.rNeck * 1.54, 0.014 * S],
        [L.rNeck * 1.18, 0.036 * S],
        [L.rFuze * 1.12, 0.052 * S],
        [0, 0.052 * S]
    ], 16), 0.14);
    neckGeo.rotateX(Math.PI * 0.5);
    const neckCollar = markNamedPart(makeMesh('fb_neck_collar', neckGeo, matSteel));
    neckCollar.position.set(0, 0, L.fuzeBaseZ - 0.010 * S);
    spinPivot.add(neckCollar);
    neckGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.42, 0.008 * S, 8, 18);
    corePivot.add(makeMesh('fb_charge_core_ring', coreRingGeo, matCore, false));
    coreRingGeo.dispose();
    const coreShardGeo = makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0));
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const shard = makeMesh(`fb_charge_prism_${i + 1}`, coreShardGeo, matCore, false);
        shard.position.set(Math.cos(a) * (L.rWaist * 1.02), Math.sin(a) * (L.rWaist * 1.02), 0);
        corePivot.add(shard);
    }
    coreShardGeo.dispose();

    // Stage 1: Forward Fuze Head, Arming Lens, Hinged Striker Spoon & Pull-Pin
    const fuzeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rFuze * 1.12, 0],
        [L.rFuze * 1.18, 0.018 * S],
        [L.rFuze * 0.96, 0.044 * S],
        [L.rFuze * 1.16, 0.056 * S],
        [L.rFuze * 1.16, 0.074 * S],
        [L.rFuze * 0.88, 0.088 * S],
        [0, 0.088 * S]
    ], 14), 0.14);
    fuzeGeo.rotateX(Math.PI * 0.5);
    const fuzeHead = markNamedPart(makeMesh('fb_fuze_housing', fuzeGeo, matBrass));
    fuzeHead.position.set(0, 0, L.fuzeBaseZ + 0.036 * S);
    spinPivot.add(fuzeHead);
    fuzeGeo.dispose();

    const bezelGeo = makeRecessedPanel(0.046 * S, 0.046 * S, 0.022 * S, 0.007 * S, 0.010 * S, 0.003 * S);
    const noseBezel = markNamedPart(makeMesh('fb_arming_bezel', bezelGeo, matSteel));
    noseBezel.position.set(0, 0, L.fuzeBaseZ + L.fuzeL + 0.002 * S);
    spinPivot.add(noseBezel);
    bezelGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
    const noseLed = makeMesh('fb_arming_led_core', ledGeo, matCore, false);
    noseLed.position.set(0, 0, L.fuzeBaseZ + L.fuzeL + 0.005 * S);
    spinPivot.add(noseLed);
    ledGeo.dispose();

    const lensGeo = new THREE.SphereGeometry(0.016 * S, 12, 8);
    lensGeo.scale(1, 1, 0.45);
    const noseLens = makeMesh('fb_arming_lens_glass', lensGeo, matGlass, false);
    noseLens.position.set(0, 0, L.fuzeBaseZ + L.fuzeL + 0.009 * S);
    spinPivot.add(noseLens);
    lensGeo.dispose();

    // Articulated Striker Spoon (Zeroed Rest Pose)
    const spoonPivot = markNamedPart(mountPivotAtLocal('spoon_pivot', spinPivot, [0, L.rFuze * 0.95, L.fuzeBaseZ + 0.086 * S], {
        role: 'safety_lever', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 0] }
    }));
    const spoonOffset = makeOffsetGroup(spoonPivot, 'spoon_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });
    const spoonPts = [
        [0.018 * S, 0.010 * S],
        [-0.022 * S, 0.022 * S],
        [-0.068 * S, 0.056 * S],
        [-L.bodyL * 0.72, 0.064 * S],
        [-L.bodyL * 0.78, 0.044 * S],
        [-L.bodyL * 0.70, 0.038 * S],
        [-0.062 * S, 0.036 * S],
        [-0.018 * S, 0.004 * S],
        [0.012 * S, -0.006 * S]
    ];
    const spoonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoonPts, 0.034 * S, 0.003 * S, {
        axis: 'x', cornerRadius: 0.004 * S
    }), 0.14);
    spoonOffset.add(markNamedPart(makeMesh('fb_striker_spoon', spoonGeo, matSteel)));
    spoonGeo.dispose();

    const hingePinGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.046 * S, 8);
    hingePinGeo.rotateZ(Math.PI * 0.5);
    spoonOffset.add(makeMesh('fb_spoon_hinge_pin', hingePinGeo, matBrass));
    hingePinGeo.dispose();

    // Articulated Pull-Pin & Finger Ring (Prismatic Slide)
    const pinPivot = markNamedPart(mountPivotAtLocal('pin_pivot', spinPivot, [-L.rFuze * 1.05, 0, L.fuzeBaseZ + 0.072 * S], {
        role: 'safety_pin', kind: 'prismatic_slide', axes: ['x'], limitsMeters: { x: [-0.08 * S, 0] }
    }));
    const pinShankGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.042 * S, 8);
    pinShankGeo.rotateZ(Math.PI * 0.5);
    const pinShank = makeMesh('fb_safety_pin_shank', pinShankGeo, matBrass);
    pinShank.position.set(0.006 * S, 0, 0);
    pinPivot.add(pinShank);
    pinShankGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(L.rPinRing, 0.0055 * S, 8, 20);
    const pullRing = markNamedPart(makeMesh('fb_safety_pull_ring', ringGeo, matBrass));
    pullRing.position.set(-L.rPinRing - 0.008 * S, 0, 0);
    pullRing.rotation.x = Math.PI * 0.12;
    pinPivot.add(pullRing);
    ringGeo.dispose();

    // Stage 4: Rear Base Cap, Anti-Roll Stabilizer Lugs & Recessed Base Exhaust
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCap * 0.84, 0],
        [L.rCap * 1.04, 0.016 * S],
        [L.rCap * 1.04, L.capL * 0.72],
        [L.rBody * 0.96, L.capL],
        [0, L.capL]
    ], 16), 0.12);
    capGeo.rotateX(Math.PI * 0.5);
    const rearCap = markNamedPart(makeMesh('fb_rear_base_cap', capGeo, matSteel));
    rearCap.position.set(0, 0, -L.halfBodyL - L.capL + 0.008 * S);
    spinPivot.add(rearCap);
    capGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.056 * S, 0], [0.044 * S, 0.022 * S], [0.012 * S, 0.026 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S }), 0.12);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const lug = makeMesh(`fb_tail_stabilizer_${i + 1}`, lugGeo, matRubber);
        lug.rotation.order = 'ZYX';
        lug.rotation.set(0, 0, a);
        lug.position.set(Math.cos(a) * (L.rCap * 0.88), Math.sin(a) * (L.rCap * 0.88), -L.halfBodyL - L.capL + 0.014 * S);
        spinPivot.add(lug);
    }
    lugGeo.dispose();

    const tailPortGeo = makeRecessedPanel(0.058 * S, 0.058 * S, 0.022 * S, 0.009 * S, 0.012 * S, 0.003 * S);
    const tailPort = markNamedPart(makeMesh('fb_rear_vent_nozzle', tailPortGeo, matGrip));
    tailPort.rotation.y = Math.PI;
    tailPort.position.set(0, 0, -L.halfBodyL - L.capL + 0.006 * S);
    spinPivot.add(tailPort);
    tailPortGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.008 * S, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const bolt = makeMesh(`fb_rear_cap_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.cos(a) * (L.rCap * 0.68), Math.sin(a) * (L.rCap * 0.68), -L.halfBodyL - L.capL + 0.006 * S);
        spinPivot.add(bolt);
    }
    boltGeo.dispose();

    addSocket('nose_hit', animGroup, [0, 0, L.noseTipZ], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, L.tailTipZ], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_flashbang_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}