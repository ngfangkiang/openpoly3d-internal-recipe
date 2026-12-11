// Asset: incendiary_grenade | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'incendiary_grenade',
    name: 'Tactical Incendiary Grenade',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'grenade', 'incendiary', 'scifi_trooper', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_red', options: ['hazard_red', 'tactical_olive', 'cyber_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.40, max: 0.58, step: 0.03 },
        ribCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasStabilizerFins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Thermite Mk-IV', values: { colorway: 'hazard_red', accentColor: '', bodyLength: 0.48, ribCount: 4, hasStabilizerFins: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Canister', values: { colorway: 'tactical_olive', accentColor: '', bodyLength: 0.40, ribCount: 3, hasStabilizerFins: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Siege Incendiary', values: { colorway: 'cyber_amber', accentColor: '', bodyLength: 0.58, ribCount: 6, hasStabilizerFins: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Armed Thermal Core', values: { colorway: 'hazard_red', accentColor: '#FF5500', bodyLength: 0.51, ribCount: 4, hasStabilizerFins: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hex-Cage Plasma Charge', values: { colorway: 'tactical_olive', accentColor: '#00E5FF', bodyLength: 0.45, ribCount: 6, hasStabilizerFins: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_frag_grenade', 'plasma_micro_missile', 'thermite_charge_pack', 'tactical_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, inferPropVfxRoleProfile,
        makeLatheProfile, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_red', 'tactical_olive', 'cyber_amber'], 'hazard_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.40, 0.58, 0.48);
    const ribCount = clampInt(options.ribCount, 3, 6, 4);
    const hasStabilizerFins = options.hasStabilizerFins !== undefined ? Boolean(options.hasStabilizerFins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, ribCount, hasStabilizerFins, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        hazard_red: { body: '#C93B4B', trim: '#3A414A', metal: '#B8C4D0', brass: '#D4A24C', grip: '#2E333B', glass: '#FFE0B2', glow: '#FF6B00' },
        tactical_olive: { body: '#4C6444', trim: '#343B3F', metal: '#A8B5C2', brass: '#C99A45', grip: '#282C30', glass: '#C8F0FF', glow: '#FF9E2C' },
        cyber_amber: { body: '#D97B29', trim: '#2E333B', metal: '#C4D0DC', brass: '#E2B44F', grip: '#232830', glass: '#FFD8A8', glow: '#FF3B1F' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        rBody: 0.088 * S,
        rGlass: 0.070 * S,
        rCore: 0.044 * S,
        rNeck: 0.062 * S,
        rFuze: 0.044 * S,
        chamberHalfZ: 0.056 * S,
        frontShellEndZ: bodyLength * 0.5 * S - 0.084 * S,
        rearShellStartZ: -bodyLength * 0.5 * S + 0.056 * S,
        fuzeLen: 0.072 * S,
        rearCapLen: 0.050 * S,
        finLen: 0.095 * S,
        ribCount
    });

    const matBody = makeMat('mat_grenade_body', 'primary_surface', {
        color: pal.body, roughness: 0.46, metalness: 0.14, hdrMetalness: 0.28,
        microKind: 'panel_lines', aoAxis: 'radial_y'
    });
    const matTrim = makeMat('mat_grenade_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.52, metalness: 0.34, hdrMetalness: 0.62,
        aoAxis: 'radial_y'
    });
    const matMetal = makeMat('mat_grenade_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_grenade_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
        aoAxis: 'uniform'
    });
    const matGrip = makeMat('mat_grenade_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.82, metalness: 0.04,
        microKind: 'knurled_grip', aoAxis: 'uniform'
    });
    const matGlass = makeMat('mat_grenade_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.34, depthWrite: false, aoAxis: 'uniform'
    });
    const matCore = makeMat('mat_grenade_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_grenade_body) matByName.mat_grenade_body.color.set(p.body);
        if (matByName.mat_grenade_trim) matByName.mat_grenade_trim.color.set(p.trim);
        if (matByName.mat_grenade_metal) matByName.mat_grenade_metal.color.set(p.metal);
        if (matByName.mat_grenade_brass) matByName.mat_grenade_brass.color.set(p.brass);
        if (matByName.mat_grenade_grip) matByName.mat_grenade_grip.color.set(p.grip);
        if (matByName.mat_grenade_glass) matByName.mat_grenade_glass.color.set(p.glass);
        if (matByName.mat_grenade_core) {
            matByName.mat_grenade_core.color.set(g);
            setDayEmissive(matByName.mat_grenade_core, g, 0.45);
            setNightEmissive(matByName.mat_grenade_core, g, 1.65);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    // Stage 3: Split Armored Canister Shells (Front & Rear around Central Thermal Chamber)
    const frontShellStartZ = L.chamberHalfZ - 0.010 * S;
    const frontShellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, frontShellStartZ],
        [L.rBody * 0.94, frontShellStartZ],
        [L.rBody * 1.03, frontShellStartZ + 0.012 * S],
        [L.rBody, L.frontShellEndZ - 0.016 * S],
        [L.rBody * 0.86, L.frontShellEndZ],
        [0, L.frontShellEndZ]
    ], 20));
    frontShellGeo.rotateX(Math.PI * 0.5);
    const frontShell = markNamedPart(makeMesh('grenade_canister_front', frontShellGeo, matBody));
    spinPivot.add(frontShell);
    frontShellGeo.dispose();

    const rearShellEndZ = -L.chamberHalfZ + 0.010 * S;
    const rearShellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.rearShellStartZ],
        [L.rBody * 0.86, L.rearShellStartZ],
        [L.rBody, L.rearShellStartZ + 0.016 * S],
        [L.rBody, rearShellEndZ - 0.014 * S],
        [L.rBody * 1.03, rearShellEndZ - 0.008 * S],
        [L.rBody * 0.94, rearShellEndZ],
        [0, rearShellEndZ]
    ], 20));
    rearShellGeo.rotateX(Math.PI * 0.5);
    const rearShell = markNamedPart(makeMesh('grenade_canister_rear', rearShellGeo, matBody));
    spinPivot.add(rearShell);
    rearShellGeo.dispose();

    // Knurled tactical grip band on rear canister
    const gripMidZ = (L.rearShellStartZ + rearShellEndZ) * 0.5 - 0.014 * S;
    const gripGeo = makeLatheProfile([
        [L.rBody * 0.98, -0.022 * S],
        [L.rBody * 1.05, -0.018 * S],
        [L.rBody * 1.05, 0.018 * S],
        [L.rBody * 0.98, 0.022 * S]
    ], 20);
    gripGeo.rotateX(Math.PI * 0.5);
    const gripBand = markNamedPart(makeMesh('grenade_grip_band', gripGeo, matGrip));
    gripBand.position.set(0, 0, gripMidZ);
    spinPivot.add(gripBand);
    gripGeo.dispose();

    // Hazard warning stencil decals on unobstructed +/-X canister flanks
    const matHazardDecal = makeCanvasDecal('mat_grenade_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232830';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FF9E2C';
        const stripeW = w * 0.14;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + stripeW, 0);
            ctx2d.lineTo(x + stripeW - h * 0.45, h * 0.28);
            ctx2d.lineTo(x - h * 0.45, h * 0.28);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = `bold ${Math.round(h * 0.28)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('THERM-X', w * 0.5, h * 0.56, w * 0.86);
        ctx2d.fillStyle = '#FF6B00';
        ctx2d.font = `bold ${Math.round(h * 0.18)}px sans-serif`;
        ctx2d.fillText('INCENDIARY', w * 0.5, h * 0.82, w * 0.86);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.08 });

    mountSurfaceDecal('grenade_hazard_decal_l', rearShell, matHazardDecal, [0.068 * S, 0.036 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', offsetUV: [0.012 * S, 0], parent: spinPivot
    });
    mountSurfaceDecal('grenade_hazard_decal_r', rearShell, matHazardDecal, [0.068 * S, 0.036 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', offsetUV: [-0.012 * S, 0], parent: spinPivot
    });

    // Stage 2: Central Dual-Layer Thermal Chamber (Outer Sight Glass + Inner Emissive Core)
    const glassGeo = makeLatheProfile([
        [0, -L.chamberHalfZ - 0.008 * S],
        [L.rGlass, -L.chamberHalfZ - 0.008 * S],
        [L.rGlass * 1.04, 0],
        [L.rGlass, L.chamberHalfZ + 0.008 * S],
        [0, L.chamberHalfZ + 0.008 * S]
    ], 20);
    glassGeo.rotateX(Math.PI * 0.5);
    const sightGlass = markNamedPart(makeMesh('grenade_sight_glass', glassGeo, matGlass, false));
    sightGlass.renderOrder = 2;
    spinPivot.add(sightGlass);
    glassGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', spinPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreGeo = makeLatheProfile([
        [0, -L.chamberHalfZ - 0.012 * S],
        [L.rCore * 0.85, -L.chamberHalfZ - 0.012 * S],
        [L.rCore, -L.chamberHalfZ * 0.45],
        [L.rCore * 0.82, 0],
        [L.rCore, L.chamberHalfZ * 0.45],
        [L.rCore * 0.85, L.chamberHalfZ + 0.012 * S],
        [0, L.chamberHalfZ + 0.012 * S]
    ], 16);
    coreGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('grenade_thermite_core', coreGeo, matCore, false)));
    coreGeo.dispose();

    const coilPts = [];
    for (let k = 0; k <= 24; k++) {
        const t = k / 24;
        const ang = t * Math.PI * 6;
        const rCoil = L.rCore + 0.010 * S;
        coilPts.push([Math.cos(ang) * rCoil, Math.sin(ang) * rCoil, (-L.chamberHalfZ + 0.008 * S) + t * (L.chamberHalfZ * 2 - 0.016 * S)]);
    }
    const coilGeo = makeTaperedTube(coilPts, 0.005 * S, 24, 6, { profile: 'round' });
    corePivot.add(markNamedPart(makeMesh('grenade_core_coil', coilGeo, matBrass, false)));
    coilGeo.dispose();

    // Armored protective cage ribs + chunky bulkhead bolts around thermal chamber
    const ribSpan = L.chamberHalfZ * 2 + 0.036 * S;
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, ribSpan, 0.004 * S, 2, 2.4));
    const boltGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.012 * S, 6);
    for (let i = 0; i < L.ribCount; i++) {
        const ang = (i / L.ribCount) * Math.PI * 2 + Math.PI / L.ribCount;
        const rRib = L.rGlass + 0.016 * S;
        const rib = markNamedPart(makeMesh(`grenade_cage_rib_${i + 1}`, ribGeo, matTrim));
        rib.position.set(Math.cos(ang) * rRib, Math.sin(ang) * rRib, 0);
        rib.rotation.z = ang - Math.PI * 0.5;
        spinPivot.add(rib);

        for (const [bi, bz] of [[1, -L.chamberHalfZ - 0.012 * S], [2, L.chamberHalfZ + 0.012 * S]]) {
            const bolt = makeMesh(`grenade_rib_bolt_${i + 1}_${bi}`, boltGeo, matMetal);
            const rBolt = L.rBody + 0.001 * S;
            bolt.position.set(Math.cos(ang) * rBolt, Math.sin(ang) * rBolt, bz);
            bolt.rotation.z = ang - Math.PI * 0.5;
            spinPivot.add(bolt);
        }
    }
    ribGeo.dispose();
    boltGeo.dispose();

    // Stage 2B: Forward Heat-Sink Collar & Recessed Cooling Louvers
    const neckStartZ = L.frontShellEndZ - 0.010 * S;
    const neckEndZ = neckStartZ + 0.048 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, neckStartZ],
        [L.rBody * 0.88, neckStartZ],
        [L.rNeck * 1.18, neckStartZ + 0.014 * S],
        [L.rNeck * 1.14, neckEndZ - 0.010 * S],
        [L.rNeck * 0.92, neckEndZ],
        [0, neckEndZ]
    ], 16));
    collarGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('grenade_neck_collar', collarGeo, matTrim)));
    collarGeo.dispose();

    const ventGeo = makeRecessedPanel(0.024 * S, 0.032 * S, 0.014 * S, 0.004 * S, 0.007 * S, 0.002 * S);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5 + Math.PI * 0.25;
        const vent = makeMesh(`grenade_collar_vent_${i + 1}`, ventGeo, matMetal);
        const rV = L.rNeck * 1.10;
        vent.position.set(Math.cos(a) * rV, Math.sin(a) * rV, (neckStartZ + neckEndZ) * 0.5);
        vent.rotation.set(Math.PI * 0.5, 0, a - Math.PI * 0.5);
        spinPivot.add(vent);
    }
    ventGeo.dispose();

    // Stage 1: Front Striker Fuze Head, Nose Optic Recess, Pull-Pin Ring & Safety Spoon Lever
    const fuzeStartZ = neckEndZ - 0.010 * S;
    const fuzeEndZ = fuzeStartZ + L.fuzeLen;
    const fuzeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, fuzeStartZ],
        [L.rFuze * 1.14, fuzeStartZ],
        [L.rFuze * 1.18, fuzeStartZ + L.fuzeLen * 0.45],
        [L.rFuze * 0.96, fuzeEndZ - 0.012 * S],
        [L.rFuze * 0.72, fuzeEndZ],
        [0, fuzeEndZ]
    ], 16));
    fuzeGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('grenade_fuze_head', fuzeGeo, matMetal)));
    fuzeGeo.dispose();

    const noseRecessGeo = makeRecessedPanel(0.044 * S, 0.044 * S, 0.018 * S, 0.007 * S, 0.009 * S, 0.003 * S);
    const noseRecess = markNamedPart(makeMesh('grenade_nose_recess', noseRecessGeo, matTrim));
    noseRecess.position.set(0, 0, fuzeEndZ - 0.004 * S);
    spinPivot.add(noseRecess);
    noseRecessGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
    const armingLed = markNamedPart(makeMesh('grenade_arming_led', ledGeo, matCore, false));
    armingLed.position.set(0, 0, fuzeEndZ + 0.002 * S);
    spinPivot.add(armingLed);
    ledGeo.dispose();

    // Cotter pin collar & brass pull ring on +X side of fuze
    const pinCollarGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.026 * S, 8);
    pinCollarGeo.rotateZ(Math.PI * 0.5);
    const pinCollar = markNamedPart(makeMesh('grenade_pin_collar', pinCollarGeo, matBrass));
    pinCollar.position.set(L.rFuze * 1.12, 0.006 * S, fuzeStartZ + L.fuzeLen * 0.48);
    spinPivot.add(pinCollar);
    pinCollarGeo.dispose();

    const rRing = 0.032 * S;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.0055 * S, 8, 18);
    const pullRing = markNamedPart(makeMesh('grenade_pull_ring', ringGeo, matBrass));
    pullRing.position.set(L.rFuze * 1.18 + rRing * 0.88, 0.006 * S, fuzeStartZ + L.fuzeLen * 0.48);
    pullRing.rotation.x = Math.PI * 0.12;
    spinPivot.add(pullRing);
    ringGeo.dispose();

    // Articulated safety spoon lever hugging +Y side of canister
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', spinPivot, [0, L.rFuze * 1.12, fuzeStartZ + L.fuzeLen * 0.52], {
        role: 'safety_lever', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 0] }
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const hingeGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.024 * S, 0.004 * S, 2, 2.4);
    leverOffset.add(markNamedPart(makeMesh('grenade_lever_hinge', hingeGeo, matTrim)));
    hingeGeo.dispose();

    const leverLenZ = (fuzeStartZ + L.fuzeLen * 0.52) - (rearShellEndZ - 0.032 * S);
    const leverDropY = (L.rBody + 0.018 * S) - L.rFuze * 1.12;
    const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.012 * S, 0.006 * S],
        [-0.038 * S, leverDropY + 0.014 * S],
        [-leverLenZ, leverDropY + 0.006 * S],
        [-leverLenZ - 0.012 * S, leverDropY - 0.014 * S],
        [-leverLenZ + 0.008 * S, leverDropY - 0.012 * S],
        [-0.044 * S, leverDropY - 0.002 * S],
        [-0.006 * S, -0.008 * S]
    ], 0.026 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S }));
    leverOffset.add(markNamedPart(makeMesh('grenade_safety_lever', leverGeo, matMetal)));
    leverGeo.dispose();

    // Stage 4: Rear Pressure Cap, Recessed Thruster/Vent Bell & Optional Stabilizer Fins
    const rearCapStartZ = L.rearShellStartZ - L.rearCapLen + 0.010 * S;
    const rearCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, rearCapStartZ],
        [L.rBody * 0.62, rearCapStartZ],
        [L.rBody * 0.84, rearCapStartZ + L.rearCapLen * 0.42],
        [L.rBody * 0.92, L.rearShellStartZ + 0.010 * S],
        [0, L.rearShellStartZ + 0.010 * S]
    ], 18));
    rearCapGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('grenade_rear_cap', rearCapGeo, matTrim)));
    rearCapGeo.dispose();

    const rearBellGeo = makeRecessedPanel(L.rBody * 1.05, L.rBody * 1.05, 0.028 * S, 0.012 * S, 0.015 * S, 0.004 * S);
    const rearBell = markNamedPart(makeMesh('grenade_rear_vent_bell', rearBellGeo, matMetal));
    rearBell.rotation.y = Math.PI;
    rearBell.position.set(0, 0, rearCapStartZ + 0.004 * S);
    spinPivot.add(rearBell);
    rearBellGeo.dispose();

    const rearPortGeo = new THREE.CylinderGeometry(0.024 * S, 0.028 * S, 0.012 * S, 12);
    rearPortGeo.rotateX(Math.PI * 0.5);
    const rearPort = markNamedPart(makeMesh('grenade_rear_ignition_port', rearPortGeo, matCore, false));
    rearPort.position.set(0, 0, rearCapStartZ + 0.002 * S);
    spinPivot.add(rearPort);
    rearPortGeo.dispose();

    if (hasStabilizerFins) {
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0],
            [L.finLen * 0.88, 0],
            [L.finLen, 0.022 * S],
            [L.finLen * 0.25, 0.048 * S],
            [0, 0.036 * S]
        ], 0.007 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.003 * S }));
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const fin = markNamedPart(makeMesh(`grenade_stab_fin_${i + 1}`, finGeo, matTrim));
            fin.rotation.order = 'ZYX';
            fin.rotation.set(0.07, 0, ang);
            fin.position.set(Math.cos(ang) * L.rBody * 0.72, Math.sin(ang) * L.rBody * 0.72, rearCapStartZ + 0.012 * S);
            spinPivot.add(fin);
        }
        finGeo.dispose();
    }

    addSocket('nose_hit', animGroup, [0, 0, fuzeEndZ + 0.014 * S], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, rearCapStartZ - 0.016 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_incendiary_grenade', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}