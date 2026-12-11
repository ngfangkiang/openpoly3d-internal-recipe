// Asset: tactical_stun_grenade | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// Archetype: projectile_ammo | Rig: projectile_flight | Pivot: center (+Z flight)

export const meta = {
    id: 'tactical_stun_grenade',
    name: 'Tactical Stun Grenade',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core', 'hinged_lever'],
    sceneTags: ['projectile', 'grenade', 'stun', 'flashbang', 'tactical', 'scifi', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spec_ops', options: ['spec_ops', 'arctic_breach', 'hazard_riot'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.42, max: 0.64, step: 0.04 },
        ventPorts: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasStabilizerFins: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Spec-Ops M84 Stun',
            values: { colorway: 'spec_ops', accentColor: '', bodyLength: 0.48, ventPorts: 6, hasStabilizerFins: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Pocket Flash',
            values: { colorway: 'arctic_breach', accentColor: '', bodyLength: 0.42, ventPorts: 4, hasStabilizerFins: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Heavy Airburst Stun',
            values: { colorway: 'hazard_riot', accentColor: '', bodyLength: 0.64, ventPorts: 8, hasStabilizerFins: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Armed Strobe Active',
            values: { colorway: 'spec_ops', accentColor: '#00E5FF', bodyLength: 0.52, ventPorts: 6, hasStabilizerFins: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Finned Launcher Ordnance',
            values: { colorway: 'hazard_riot', accentColor: '#FF9E2C', bodyLength: 0.56, ventPorts: 6, hasStabilizerFins: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_smoke_grenade', 'emp_breach_charge', 'micro_seeker_missile', 'tactical_ammo_crate'],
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

    const colorway = pick(options.colorway, ['spec_ops', 'arctic_breach', 'hazard_riot'], 'spec_ops');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.42, 0.64, 0.48);
    const ventPorts = clampInt(options.ventPorts, 4, 8, 6);
    const hasStabilizerFins = options.hasStabilizerFins !== undefined ? Boolean(options.hasStabilizerFins) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, ventPorts, hasStabilizerFins, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        spec_ops: { body: '#3B4A42', grip: '#2B3038', metal: '#B4C0CC', brass: '#D4A24C', stripe: '#F4C430', glow: '#00E5FF' },
        arctic_breach: { body: '#D8E2EC', grip: '#424B57', metal: '#9AA8B8', brass: '#C99A49', stripe: '#2F6FD6', glow: '#38BDF8' },
        hazard_riot: { body: '#454C56', grip: '#252930', metal: '#C2CDD8', brass: '#E2A83B', stripe: '#FF6B2B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.spec_ops;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfL = bodyLength * 0.5 * S;
    const L = strictLayout({
        S,
        bodyLen: bodyLength * S,
        halfL,
        rCanister: 0.076 * S,
        rGrip: 0.082 * S,
        rBumper: 0.094 * S,
        rBaffle: 0.096 * S,
        rFuze: 0.048 * S,
        rCore: 0.086 * S,
        zTailTip: -halfL - 0.046 * S,
        zRearBumperStart: -halfL,
        zRearBumperEnd: -halfL + 0.074 * S,
        zGripStart: -halfL + 0.068 * S,
        zGripEnd: halfL - 0.118 * S,
        zBaffleStart: halfL - 0.122 * S,
        zBaffleMid: halfL - 0.066 * S,
        zBaffleEnd: halfL - 0.014 * S,
        zFuzeStart: halfL - 0.020 * S,
        zFuzeEnd: halfL + 0.086 * S,
        zNoseTip: halfL + 0.106 * S,
        finLen: 0.115 * S
    });

    const matBody = makeMat('mat_grenade_body', 'primary_surface', {
        color: pal.body, roughness: 0.58, metalness: 0.14, microKind: 'panel_lines', aoAxis: 'radial_y'
    });
    const matGrip = makeMat('mat_grenade_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip', aoAxis: 'radial_y'
    });
    const matMetal = makeMat('mat_grenade_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_grenade_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'uniform'
    });
    const matLens = makeMat('mat_grenade_lens', 'glass_clear', {
        color: '#AEE8FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.58, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_grenade_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spec_ops;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_grenade_body) matByName.mat_grenade_body.color.set(p.body);
        if (matByName.mat_grenade_grip) matByName.mat_grenade_grip.color.set(p.grip);
        if (matByName.mat_grenade_metal) matByName.mat_grenade_metal.color.set(p.metal);
        if (matByName.mat_grenade_brass) matByName.mat_grenade_brass.color.set(p.brass);
        if (matByName.mat_grenade_core) {
            matByName.mat_grenade_core.color.set(g);
            setDayEmissive(matByName.mat_grenade_core, g, 0.38);
            setNightEmissive(matByName.mat_grenade_core, g, 1.65);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    const canisterGeo = makeLatheProfile([
        [0, L.zRearBumperStart - 0.024 * S],
        [L.rCanister * 0.62, L.zRearBumperStart - 0.024 * S],
        [L.rCanister, L.zRearBumperStart + 0.015 * S],
        [L.rCanister, L.zBaffleEnd - 0.010 * S],
        [L.rFuze * 0.90, L.zBaffleEnd],
        [0, L.zBaffleEnd]
    ], 18);
    canisterGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('grenade_canister_body', canisterGeo, matBody)));
    canisterGeo.dispose();

    const gripGeo = makeLatheProfile([
        [L.rCanister * 0.96, L.zGripStart],
        [L.rGrip, L.zGripStart + 0.012 * S],
        [L.rGrip * 0.96, (L.zGripStart + L.zGripEnd) * 0.5],
        [L.rGrip, L.zGripEnd - 0.012 * S],
        [L.rCanister * 0.96, L.zGripEnd]
    ], 18);
    gripGeo.rotateX(Math.PI * 0.5);
    const gripSleeve = markNamedPart(makeMesh('grenade_grip_sleeve', gripGeo, matGrip));
    spinPivot.add(gripSleeve);
    gripGeo.dispose();

    const rearBumperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.zRearBumperStart - 0.032 * S],
        [0.044 * S, L.zRearBumperStart - 0.032 * S],
        [0.068 * S, L.zRearBumperStart - 0.016 * S],
        [L.rBumper, L.zRearBumperStart + 0.010 * S],
        [L.rBumper, L.zRearBumperEnd - 0.014 * S],
        [L.rCanister * 0.98, L.zRearBumperEnd]
    ], 16));
    rearBumperGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('grenade_rear_bumper', rearBumperGeo, matGrip)));
    rearBumperGeo.dispose();

    const baffleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCanister * 0.96, L.zBaffleStart],
        [L.rBaffle, L.zBaffleStart + 0.010 * S],
        [L.rBaffle, L.zBaffleMid - 0.018 * S],
        [0.072 * S, L.zBaffleMid - 0.012 * S],
        [0.072 * S, L.zBaffleMid + 0.012 * S],
        [L.rBaffle * 0.96, L.zBaffleMid + 0.018 * S],
        [L.rBaffle * 0.94, L.zBaffleEnd - 0.014 * S],
        [L.rFuze * 1.16, L.zBaffleEnd],
        [L.rFuze * 0.90, L.zBaffleEnd]
    ], 18));
    baffleGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('grenade_upper_baffle', baffleGeo, matMetal)));
    baffleGeo.dispose();

    const clampBandGeo = makeLatheProfile([
        [L.rGrip * 0.98, 0],
        [L.rGrip + 0.008 * S, 0.004 * S],
        [L.rGrip + 0.008 * S, 0.016 * S],
        [L.rGrip * 0.98, 0.020 * S]
    ], 18);
    clampBandGeo.rotateX(Math.PI * 0.5);
    for (const [bi, bz] of [[1, L.zGripStart + 0.018 * S], [2, L.zGripEnd - 0.038 * S]]) {
        const band = makeMesh(`grenade_collar_band_${bi}`, clampBandGeo, matMetal);
        band.position.set(0, 0, bz);
        spinPivot.add(band);
    }
    clampBandGeo.dispose();

    const fuzeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.zFuzeStart],
        [L.rFuze * 1.12, L.zFuzeStart],
        [L.rFuze * 0.92, L.zFuzeStart + 0.024 * S],
        [L.rFuze * 1.06, L.zFuzeStart + 0.042 * S],
        [L.rFuze * 1.06, L.zFuzeEnd - 0.014 * S],
        [L.rFuze * 0.78, L.zFuzeEnd],
        [0, L.zFuzeEnd]
    ], 8));
    fuzeGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('grenade_fuze_head', fuzeGeo, matMetal)));
    fuzeGeo.dispose();

    const fuzeCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.zFuzeEnd - 0.010 * S],
        [L.rFuze * 0.82, L.zFuzeEnd - 0.010 * S],
        [L.rFuze * 0.68, L.zFuzeEnd + 0.012 * S],
        [L.rFuze * 0.44, L.zNoseTip - 0.008 * S],
        [0, L.zNoseTip - 0.008 * S]
    ], 12));
    fuzeCapGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('grenade_fuze_cap', fuzeCapGeo, matBody)));
    fuzeCapGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.016 * S, -0.020 * S], [0.024 * S, -0.020 * S],
        [0.028 * S, 0.014 * S], [-0.010 * S, 0.022 * S]
    ], 0.016 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S }));
    for (const sgn of [-1, 1]) {
        const lug = makeMesh(`grenade_guard_lug_${sgn > 0 ? 'l' : 'r'}`, lugGeo, matMetal);
        lug.position.set(sgn * (L.rFuze * 0.90), 0, L.zFuzeEnd - 0.024 * S);
        if (sgn < 0) lug.rotation.z = Math.PI;
        spinPivot.add(lug);
    }
    lugGeo.dispose();

    const pinCollarGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.014 * S, 0.014 * S], [0.009 * S, 0.024 * S], [0, 0.024 * S]
    ], 10);
    pinCollarGeo.rotateZ(Math.PI * 0.5);
    const pinCollar = markNamedPart(makeMesh('grenade_pull_pin_collar', pinCollarGeo, matBrass));
    pinCollar.position.set(-L.rFuze * 0.86, 0, L.zFuzeEnd - 0.024 * S);
    spinPivot.add(pinCollar);
    pinCollarGeo.dispose();

    const pinRingGeo = new THREE.TorusGeometry(0.030 * S, 0.0055 * S, 8, 20);
    const pinRing = markNamedPart(makeMesh('grenade_pull_pin_ring', pinRingGeo, matBrass));
    pinRing.position.set(-L.rFuze * 0.95 - 0.032 * S, 0, L.zFuzeEnd - 0.024 * S);
    pinRing.rotation.set(0.28, 0.14, 0);
    spinPivot.add(pinRing);
    pinRingGeo.dispose();

    const spoonPivot = markNamedPart(mountPivotAtLocal('spoon_pivot', spinPivot, [L.rFuze * 0.92, 0, L.zFuzeEnd - 0.022 * S], {
        role: 'safety_lever', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-55, 0] }
    }));
    const spoonDropZ = L.zFuzeEnd - 0.022 * S - (L.zGripStart + 0.035 * S);
    const spoonPts = [
        [-0.014 * S, 0, 0.012 * S],
        [0.010 * S, 0, 0.004 * S],
        [L.rBaffle - L.rFuze * 0.92 + 0.018 * S, 0, -0.058 * S],
        [L.rBaffle - L.rFuze * 0.92 + 0.014 * S, 0, -spoonDropZ * 0.58],
        [L.rGrip - L.rFuze * 0.92 + 0.020 * S, 0, -spoonDropZ]
    ];
    const spoonGeo = bakeConvexEdgeHighlight(makeTaperedTube(spoonPts, [0.014 * S, 0.016 * S, 0.018 * S, 0.017 * S, 0.015 * S], 20, 8, {
        profile: 'strap', aspect: 0.34, widthHint: [0, 1, 0]
    }));
    spoonPivot.add(markNamedPart(makeMesh('grenade_safety_spoon', spoonGeo, matMetal)));
    spoonGeo.dispose();

    const hingePinGeo = makeRoundedBox(0.012 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.5);
    spoonPivot.add(makeMesh('grenade_spoon_hinge_pin', hingePinGeo, matBrass));
    hingePinGeo.dispose();

    const frontBezelGeo = makeRecessedPanel(0.034 * S, 0.034 * S, 0.018 * S, 0.006 * S, 0.009 * S, 0.002 * S);
    const frontBezel = markNamedPart(makeMesh('grenade_front_optic_bezel', frontBezelGeo, matMetal));
    frontBezel.position.set(0, 0, L.zNoseTip - 0.012 * S);
    spinPivot.add(frontBezel);
    frontBezelGeo.dispose();

    const frontDiodeGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
    const frontDiode = makeMesh('grenade_front_optic_core', frontDiodeGeo, matCore, false);
    frontDiode.position.set(0, 0, L.zNoseTip - 0.007 * S);
    spinPivot.add(frontDiode);
    frontDiodeGeo.dispose();

    const frontLensGeo = new THREE.SphereGeometry(0.013 * S, 12, 8);
    frontLensGeo.scale(1, 1, 0.65);
    const frontLens = makeMesh('grenade_front_optic_lens', frontLensGeo, matLens, false);
    frontLens.position.set(0, 0, L.zNoseTip - 0.003 * S);
    spinPivot.add(frontLens);
    frontLensGeo.dispose();

    const rearBezelGeo = makeRecessedPanel(0.056 * S, 0.056 * S, 0.022 * S, 0.008 * S, 0.012 * S, 0.003 * S);
    const rearBezel = markNamedPart(makeMesh('grenade_rear_vent_bezel', rearBezelGeo, matMetal));
    rearBezel.rotation.y = Math.PI;
    rearBezel.position.set(0, 0, L.zRearBumperStart - 0.030 * S);
    spinPivot.add(rearBezel);
    rearBezelGeo.dispose();

    const rearCoreGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.016 * S, 0.007 * S], [0, 0.007 * S]
    ], 12);
    rearCoreGeo.rotateX(Math.PI * 0.5);
    const rearCore = makeMesh('grenade_rear_vent_core', rearCoreGeo, matCore, false);
    rearCore.position.set(0, 0, L.zRearBumperStart - 0.036 * S);
    spinPivot.add(rearCore);
    rearCoreGeo.dispose();

    const ribLen = (L.zGripEnd - L.zGripStart) * 0.88;
    const ribGeo = makeRoundedBox(0.012 * S, 0.012 * S, ribLen, 0.004 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5 + Math.PI * 0.25;
        const rib = makeMesh(`grenade_bumper_rib_${i + 1}`, ribGeo, matMetal);
        rib.position.set(Math.cos(a) * (L.rGrip + 0.002 * S), Math.sin(a) * (L.rGrip + 0.002 * S), (L.zGripStart + L.zGripEnd) * 0.5);
        rib.rotation.z = a;
        spinPivot.add(rib);
    }
    ribGeo.dispose();

    const portGeo = makeRecessedPanel(0.026 * S, 0.026 * S, 0.018 * S, 0.005 * S, 0.009 * S, 0.002 * S);
    const portDiodeGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    const zPort = L.zBaffleStart + 0.024 * S;
    for (let i = 0; i < ventPorts; i++) {
        const a = (i / ventPorts) * Math.PI * 2 + Math.PI / ventPorts;
        const port = makeMesh(`grenade_flash_port_${i + 1}`, portGeo, matGrip);
        port.rotation.order = 'ZYX';
        port.rotation.set(0, Math.PI * 0.5, a);
        port.position.set(Math.cos(a) * (L.rBaffle - 0.002 * S), Math.sin(a) * (L.rBaffle - 0.002 * S), zPort);
        spinPivot.add(port);

        const diode = makeMesh(`grenade_flash_diode_${i + 1}`, portDiodeGeo, matCore, false);
        diode.position.set(Math.cos(a) * (L.rBaffle + 0.001 * S), Math.sin(a) * (L.rBaffle + 0.001 * S), zPort);
        spinPivot.add(diode);
    }
    portGeo.dispose();
    portDiodeGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', spinPivot, [0, 0, L.zBaffleMid], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -30, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreRingGeo = new THREE.TorusGeometry(L.rCore, 0.0065 * S, 8, 22);
    corePivot.add(makeMesh('grenade_core_ring', coreRingGeo, matCore, false));
    coreRingGeo.dispose();

    const nodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0));
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const node = makeMesh(`grenade_core_node_${i + 1}`, nodeGeo, matCore, false);
        node.position.set(Math.cos(a) * (L.rCore + 0.004 * S), Math.sin(a) * (L.rCore + 0.004 * S), 0);
        corePivot.add(node);
    }
    nodeGeo.dispose();

    if (hasStabilizerFins) {
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [L.finLen * 0.88, 0], [L.finLen, 0.042 * S],
            [L.finLen * 0.55, 0.056 * S], [L.finLen * 0.12, 0.026 * S]
        ], 0.007 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.004 * S }));
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
            const fin = markNamedPart(makeMesh(`grenade_stab_fin_${i + 1}`, finGeo, matMetal));
            fin.rotation.order = 'ZYX';
            fin.rotation.set(0.07, 0, ang);
            fin.position.set(Math.cos(ang) * (L.rBumper - 0.012 * S), Math.sin(ang) * (L.rBumper - 0.012 * S), L.zRearBumperStart - 0.016 * S);
            spinPivot.add(fin);
        }
        finGeo.dispose();
    }

    const matStencil = makeCanvasDecal('mat_grenade_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(0, 0, w, h * 0.18);
        ctx2d.fillRect(0, h * 0.82, w, h * 0.18);
        ctx2d.fillStyle = '#14181F';
        for (let x = -h; x < w + h; x += 36) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 18, 0);
            ctx2d.lineTo(x + 8, h * 0.18);
            ctx2d.lineTo(x - 10, h * 0.18);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('M84-X STUN', w * 0.5, h * 0.52, w * 0.86);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });

    mountSurfaceDecal('grenade_stencil_top', gripSleeve, matStencil, [0.072 * S, 0.115 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });
    mountSurfaceDecal('grenade_stencil_bot', gripSleeve, matStencil, [0.072 * S, 0.115 * S], {
        face: '-y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });

    addSocket('nose_hit', animGroup, [0, 0, L.zNoseTip], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, L.zTailTip], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_stun_grenade_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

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