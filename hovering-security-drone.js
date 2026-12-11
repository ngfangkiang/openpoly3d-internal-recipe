// Asset: hovering_security_drone | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Hovering patrol security drone with twin VTOL ducted fans, dorsal impeller, and 360-deg underbelly gimbal turret.

export const meta = {
    id: 'hovering_security_drone',
    name: 'Hovering Security Drone',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_aim', 'hover_patrol', 'pipe_ports'],
    sceneTags: ['drone', 'security', 'hover', 'scifi', 'space', 'patrol', 'turret', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'tactical_slate', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasTwinStunner: { type: 'boolean', group: 'structure', default: true },
        hasSensorHalo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Patrol Drone',
            values: { colorway: 'orbital_white', accentColor: '', bodyWidth: 1.0, hasTwinStunner: true, hasSensorHalo: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Scout Unit',
            values: { colorway: 'tactical_slate', accentColor: '', bodyWidth: 0.85, hasTwinStunner: false, hasSensorHalo: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Hazard Enforcer',
            values: { colorway: 'hazard_amber', accentColor: '', bodyWidth: 1.18, hasTwinStunner: true, hasSensorHalo: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Alert Interceptor',
            values: { colorway: 'tactical_slate', accentColor: '#FF3B6B', bodyWidth: 1.05, hasTwinStunner: true, hasSensorHalo: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unarmed Lidar Recon',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', bodyWidth: 0.95, hasTwinStunner: false, hasSensorHalo: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orbital_charging_dock', 'heavy_cargo_loader_drone', 'automated_sentry_turret', 'recon_sensor_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'tactical_slate', 'hazard_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyWidth = clamp(options.bodyWidth, 0.85, 1.2, 1.0);
    const hasTwinStunner = options.hasTwinStunner !== undefined ? Boolean(options.hasTwinStunner) : true;
    const hasSensorHalo = options.hasSensorHalo !== undefined ? Boolean(options.hasSensorHalo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyWidth, hasTwinStunner, hasSensorHalo, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#DCE4EC', frame: '#3A414A', metal: '#B8C4D0', trim: '#252A33', glow: '#00E5FF', stripe: '#2F6FD6' },
        tactical_slate: { hull: '#4A5260', frame: '#262B34', metal: '#9AA6B4', trim: '#1C2028', glow: '#FF3B6B', stripe: '#D4A24C' },
        hazard_amber: { hull: '#D99B26', frame: '#2E333B', metal: '#B8C4D0', trim: '#1F2329', glow: '#FF9E2C', stripe: '#252932' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = roleProfile.smoothness || 2.45;
    const bevSeg = roleProfile.bevelSegments || 2;
    const decalRes = roleProfile.decalRes || 256;

    const L = strictLayout({
        S,
        W: bodyWidth,
        skidY: 0.032 * S,
        skidX: 0.28 * S * bodyWidth,
        skidLen: 0.56 * S,
        hullY: 0.44 * S,
        hullW: 0.62 * S * bodyWidth,
        hullH: 0.36 * S,
        hullD: 0.64 * S,
        nacelleX: (0.49 * bodyWidth + 0.14) * S,
        nacelleY: 0.48 * S,
        nacelleZ: -0.02 * S,
        rShroudOut: 0.21 * S,
        rShroudIn: 0.165 * S,
        shroudH: 0.14 * S,
        rDorsal: 0.145 * S,
        dorsalY: 0.635 * S,
        turretY: 0.23 * S,
        turretZ: 0.05 * S,
        recoilStroke: 0.042 * S,
        rHalo: 0.24 * S,
        haloY: 0.77 * S,
        rearPackZ: -0.34 * S
    });

    const matHull = makeMat('mat_drone_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.08, clearcoat: 0.24, clearcoatRoughness: 0.32, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_drone_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.54, metalness: 0.36, hdrMetalness: 0.68, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_drone_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRotor = makeMat('mat_drone_rotor', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_drone_rubber', 'secondary_trim', {
        color: pal.trim, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matStripe = makeMat('mat_drone_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.46, metalness: 0.06
    });
    const matLens = makeMat('mat_drone_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_drone_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drone_hull) matByName.mat_drone_hull.color.set(p.hull);
        if (matByName.mat_drone_frame) matByName.mat_drone_frame.color.set(p.frame);
        if (matByName.mat_drone_metal) matByName.mat_drone_metal.color.set(p.metal);
        if (matByName.mat_drone_rotor) matByName.mat_drone_rotor.color.set(p.metal);
        if (matByName.mat_drone_rubber) matByName.mat_drone_rubber.color.set(p.trim);
        if (matByName.mat_drone_stripe) matByName.mat_drone_stripe.color.set(p.stripe);
        if (matByName.mat_drone_glow) {
            matByName.mat_drone_glow.color.set(g);
            setDayEmissive(matByName.mat_drone_glow, g, 0.35);
            setNightEmissive(matByName.mat_drone_glow, g, 1.55);
        }
    });

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, 0, 0], {
        role: 'hover_bob', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { bobAmpMeters: 0.045 * S, bobHz: 0.85 }
    }));

    const hullCore = markNamedPart(makeMesh(
        'drone_hull_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.94, L.hullH * 0.62, L.hullD * 0.94, 0.06 * S, bevSeg, smooth)),
        matFrame
    ));
    hullCore.position.set(0, L.hullY, 0);
    floatPivot.add(hullCore);

    const hullUpper = markNamedPart(makeMesh(
        'drone_hull_carapace',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH * 0.56, L.hullD, 0.085 * S, bevSeg, smooth, 0.88)),
        matHull
    ));
    hullUpper.position.set(0, L.hullY + L.hullH * 0.24, -0.01 * S);
    floatPivot.add(hullUpper);

    const hullBelly = markNamedPart(makeMesh(
        'drone_hull_belly',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.86, L.hullH * 0.36, L.hullD * 0.86, 0.055 * S, bevSeg, smooth)),
        matHull
    ));
    hullBelly.position.set(0, L.hullY - L.hullH * 0.28, 0.01 * S);
    floatPivot.add(hullBelly);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.hullH * 0.44, L.hullD * 0.66, 0.025 * S, bevSeg, smooth));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`drone_cheek_plate_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matStripe);
        cheek.position.set(sgn * (L.hullW * 0.48), L.hullY + 0.02 * S, 0.02 * S);
        floatPivot.add(cheek);
    }
    cheekGeo.dispose();

    const visorBay = markNamedPart(makeMesh(
        'drone_optic_bay',
        makeRecessedPanel(0.34 * S, 0.19 * S, 0.09 * S, 0.032 * S, 0.055 * S, 0.012 * S, { face: '+z' }),
        matFrame
    ));
    visorBay.position.set(0, L.hullY + 0.02 * S, L.hullD * 0.47);
    floatPivot.add(visorBay);

    const opticHousingGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.092 * S, 0.045 * S], [0.072 * S, 0.068 * S], [0, 0.068 * S]
    ], 16);
    opticHousingGeo.rotateX(Math.PI * 0.5);
    const opticHousing = markNamedPart(makeMesh('drone_optic_barrel', opticHousingGeo, matMetal));
    opticHousing.position.set(0, L.hullY + 0.02 * S, L.hullD * 0.46);
    floatPivot.add(opticHousing);
    opticHousingGeo.dispose();

    const opticCore = markNamedPart(makeMesh('drone_optic_core', new THREE.SphereGeometry(0.052 * S, 14, 10), matGlow, false));
    opticCore.position.set(0, L.hullY + 0.02 * S, L.hullD * 0.46 + 0.052 * S);
    floatPivot.add(opticCore);

    const opticLens = markNamedPart(makeMesh('drone_optic_lens', new THREE.SphereGeometry(0.068 * S, 14, 10), matLens, false));
    opticLens.scale.set(1, 1, 0.65);
    opticLens.position.set(0, L.hullY + 0.02 * S, L.hullD * 0.46 + 0.058 * S);
    floatPivot.add(opticLens);

    const browLedGeo = makeRoundedBox(0.048 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const led = makeMesh(`drone_brow_led_${sgn > 0 ? 'l' : 'r'}`, browLedGeo, matGlow, false);
        led.position.set(sgn * 0.135 * S, L.hullY + 0.065 * S, L.hullD * 0.50);
        floatPivot.add(led);
    }
    browLedGeo.dispose();

    const rearPack = markNamedPart(makeMesh(
        'drone_rear_powerpack',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.62, L.hullH * 0.68, 0.15 * S, 0.032 * S, bevSeg, smooth)),
        matFrame
    ));
    rearPack.position.set(0, L.hullY + 0.02 * S, L.rearPackZ);
    floatPivot.add(rearPack);

    const finGeo = makeRoundedBox(L.hullW * 0.48, 0.022 * S, 0.042 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`drone_rear_fin_${i + 1}`, finGeo, matMetal);
        fin.position.set(0, L.hullY - 0.05 * S + i * 0.055 * S, L.rearPackZ - 0.072 * S);
        floatPivot.add(fin);
    }
    finGeo.dispose();

    const chargePortGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.026 * S], [0.052 * S, 0.026 * S], [0.052 * S, 0.055 * S], [0, 0.055 * S]
    ], 12);
    chargePortGeo.rotateX(-Math.PI * 0.5);
    const chargePort = makeMesh('drone_charge_port', chargePortGeo, matMetal);
    chargePort.position.set(0, L.hullY + 0.095 * S, L.rearPackZ - 0.065 * S);
    floatPivot.add(chargePort);
    chargePortGeo.dispose();

    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.058 * S, L.skidLen, 0.022 * S, bevSeg, smooth));
    const skidFootGeo = makeRoundedBox(0.076 * S, 0.024 * S, 0.11 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skid = markNamedPart(makeMesh(`drone_landing_skid_${tag}`, skidGeo, matRubber));
        skid.position.set(sgn * L.skidX, L.skidY, 0);
        floatPivot.add(skid);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const pad = makeMesh(`drone_skid_pad_${tag}_${zTag}`, skidFootGeo, matMetal);
            pad.position.set(sgn * L.skidX, L.skidY - 0.016 * S, zSgn * L.skidLen * 0.36);
            floatPivot.add(pad);

            makeStrutBetween(
                `drone_skid_strut_${tag}_${zTag}`,
                [sgn * L.skidX, L.skidY + 0.015 * S, zSgn * L.skidLen * 0.30],
                [sgn * (L.hullW * 0.30), L.hullY - L.hullH * 0.32, zSgn * L.hullD * 0.24],
                [0.018 * S, 0.022 * S],
                matMetal,
                { embed: 0.02 * S, radialSeg: 8, parent: floatPivot }
            );
        }
    }
    skidGeo.dispose();
    skidFootGeo.dispose();

    const shroudGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rShroudOut, -L.shroudH * 0.5],
        [L.rShroudOut * 1.06, 0],
        [L.rShroudOut * 0.98, L.shroudH * 0.5],
        [L.rShroudIn, L.shroudH * 0.5],
        [L.rShroudIn * 0.96, 0],
        [L.rShroudIn, -L.shroudH * 0.5],
        [L.rShroudOut, -L.shroudH * 0.5]
    ], 22));
    const thrusterRingGeo = new THREE.TorusGeometry((L.rShroudOut + L.rShroudIn) * 0.5, 0.014 * S, 8, 20);
    thrusterRingGeo.rotateX(Math.PI * 0.5);
    const rotorHubGeo = makeLatheProfile([
        [0, -0.042 * S], [0.042 * S, -0.036 * S], [0.048 * S, 0.02 * S], [0.028 * S, 0.048 * S], [0, 0.052 * S]
    ], 12);
    const bladeGeo = makeBeveledExtrude([
        [-0.018 * S, 0], [0.018 * S, 0], [0.026 * S, L.rShroudIn * 0.88], [-0.014 * S, L.rShroudIn * 0.90]
    ], 0.010 * S, 0.003 * S, { axis: 'y', bevelSegments: 1 });
    const statorGeo = makeRoundedBox(L.rShroudIn * 1.92, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.4);

    const shroudMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const nx = sgn * L.nacelleX;

        makeStrutBetween(
            `drone_nacelle_boom_${tag}`,
            [sgn * (L.hullW * 0.40), L.hullY + 0.03 * S, L.nacelleZ],
            [nx - sgn * (L.rShroudOut * 0.92), L.nacelleY, L.nacelleZ],
            [0.042 * S, 0.034 * S],
            matFrame,
            { embed: 0.03 * S, radialSeg: 10, parent: floatPivot }
        );

        const shroud = markNamedPart(makeMesh(`drone_vtol_shroud_${tag}`, shroudGeo, matHull));
        shroud.position.set(nx, L.nacelleY, L.nacelleZ);
        floatPivot.add(shroud);
        shroudMeshes.push(shroud);

        const ring = makeMesh(`drone_thruster_ring_${tag}`, thrusterRingGeo, matGlow, false);
        ring.position.set(nx, L.nacelleY - L.shroudH * 0.46, L.nacelleZ);
        floatPivot.add(ring);

        const statorA = makeMesh(`drone_stator_a_${tag}`, statorGeo, matFrame);
        statorA.position.set(nx, L.nacelleY - L.shroudH * 0.30, L.nacelleZ);
        const statorB = makeMesh(`drone_stator_b_${tag}`, statorGeo, matFrame);
        statorB.rotation.y = Math.PI * 0.5;
        statorB.position.set(nx, L.nacelleY - L.shroudH * 0.30, L.nacelleZ);
        floatPivot.add(statorA, statorB);

        const rPivot = markNamedPart(mountPivotAtLocal(`rotor_${tag}_pivot`, floatPivot, [nx, L.nacelleY + 0.01 * S, L.nacelleZ], {
            role: 'vtol_rotor', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: sgn > 0 ? 220 : -220, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        rPivot.add(makeMesh(`drone_rotor_hub_${tag}`, rotorHubGeo, matRotor));
        for (let b = 0; b < 4; b++) {
            const bHolder = makeOffsetGroup(rPivot, `drone_blade_off_${tag}_${b + 1}`, { rot: [0.22, (b * Math.PI) * 0.5, 0] });
            bHolder.add(makeMesh(`drone_rotor_blade_${tag}_${b + 1}`, bladeGeo, matRotor));
        }
    }
    shroudGeo.dispose();
    thrusterRingGeo.dispose();
    rotorHubGeo.dispose();
    bladeGeo.dispose();
    statorGeo.dispose();

    const dorsalDuctGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rDorsal * 1.18, -0.025 * S],
        [L.rDorsal * 1.22, 0.018 * S],
        [L.rDorsal * 1.12, 0.048 * S],
        [L.rDorsal * 0.94, 0.048 * S],
        [L.rDorsal * 0.94, -0.025 * S],
        [L.rDorsal * 1.18, -0.025 * S]
    ], 18));
    const dorsalDuct = markNamedPart(makeMesh('drone_dorsal_duct', dorsalDuctGeo, matFrame));
    dorsalDuct.position.set(0, L.dorsalY, -0.02 * S);
    floatPivot.add(dorsalDuct);
    dorsalDuctGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', floatPivot, [0, L.dorsalY + 0.015 * S, -0.02 * S], {
        role: 'dorsal_impeller', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 145, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const dHubGeo = makeLatheProfile([
        [0, -0.028 * S], [0.056 * S, -0.024 * S], [0.056 * S, 0.032 * S], [0.044 * S, 0.042 * S], [0, 0.042 * S]
    ], 14);
    const dHubMesh = makeMesh('drone_dorsal_hub', dHubGeo, matRotor);
    rotorPivot.add(dHubMesh);
    dHubGeo.dispose();

    const dBladeGeo = makeRoundedBox(0.026 * S, 0.009 * S, L.rDorsal * 0.86, 0.003 * S, 1, 2.4);
    for (let b = 0; b < 4; b++) {
        const dbOff = makeOffsetGroup(rotorPivot, `drone_dblade_off_${b + 1}`, { rot: [0, (b * Math.PI) * 0.5, 0.20] });
        const dbMesh = makeMesh(`drone_dorsal_blade_${b + 1}`, dBladeGeo, matRotor);
        dbMesh.position.set(0, 0, L.rDorsal * 0.44);
        dbOff.add(dbMesh);
    }
    dBladeGeo.dispose();

    const matDial = makeCanvasDecal('mat_drone_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181D26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = Math.max(6, w * 0.035);
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = Math.max(5, w * 0.025);
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, -0.8, 2.6); ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2); ctx2d.fill();
    }, { width: decalRes, height: decalRes, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('drone_dorsal_dial', dHubMesh, matDial, [0.076 * S, 0.076 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: rotorPivot
    });

    const turretSlewGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.042 * S], [0.095 * S, 0.056 * S], [0, 0.056 * S]
    ], 16);
    const turretSlew = makeMesh('drone_turret_slew_ring', turretSlewGeo, matFrame);
    turretSlew.position.set(0, L.turretY + 0.015 * S, L.turretZ);
    floatPivot.add(turretSlew);
    turretSlewGeo.dispose();

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', floatPivot, [0, L.turretY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const yokeBase = makeMesh('drone_turret_yoke', makeRoundedBox(0.16 * S, 0.042 * S, 0.14 * S, 0.012 * S, 1, 2.5), matFrame);
    yokeBase.position.set(0, -0.018 * S, 0);
    turretYaw.add(yokeBase);

    const cheekYokeGeo = makeRoundedBox(0.026 * S, 0.088 * S, 0.084 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const cy = makeMesh(`drone_turret_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekYokeGeo, matMetal);
        cy.position.set(sgn * 0.076 * S, -0.058 * S, 0);
        turretYaw.add(cy);
    }
    cheekYokeGeo.dispose();

    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, -0.075 * S, 0.01 * S], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-30, 12] }
    }));

    const turretPod = markNamedPart(makeMesh(
        'drone_turret_receiver',
        bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.076 * S, 0.15 * S, 0.018 * S, bevSeg, smooth)),
        matHull
    ));
    barrelPitch.add(turretPod);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0.072 * S], {
        role: 'turret_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.085 * S], [0.018 * S, 0.115 * S], [0, 0.115 * S]
    ], 10);
    barrelGeo.rotateX(Math.PI * 0.5);

    if (hasTwinStunner) {
        for (const sgn of [-1, 1]) {
            const brl = markNamedPart(makeMesh(`drone_stunner_barrel_${sgn > 0 ? 'l' : 'r'}`, barrelGeo, matMetal));
            brl.position.set(sgn * 0.036 * S, 0, 0);
            recoilPivot.add(brl);

            const tip = makeMesh(`drone_stunner_tip_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.016 * S, 8, 8), matGlow, false);
            tip.position.set(sgn * 0.036 * S, 0, 0.115 * S);
            recoilPivot.add(tip);
        }
    } else {
        const pulseLens = markNamedPart(makeMesh('drone_pulse_emitter', barrelGeo, matMetal));
        pulseLens.scale.set(1.25, 1.25, 0.65);
        recoilPivot.add(pulseLens);

        const pulseCore = makeMesh('drone_pulse_core', new THREE.SphereGeometry(0.022 * S, 10, 8), matGlow, false);
        pulseCore.position.set(0, 0, 0.072 * S);
        recoilPivot.add(pulseCore);
    }
    barrelGeo.dispose();

    if (hasSensorHalo) {
        const haloGeo = new THREE.TorusGeometry(L.rHalo, 0.022 * S, 10, 24);
        haloGeo.rotateX(Math.PI * 0.5);
        const haloMesh = markNamedPart(makeMesh('drone_sensor_halo', haloGeo, matHull));
        haloMesh.position.set(0, L.haloY, -0.02 * S);
        floatPivot.add(haloMesh);
        haloGeo.dispose();

        const haloAngles = [-Math.PI * 0.75, Math.PI * 0.75, 0];
        for (let i = 0; i < haloAngles.length; i++) {
            const ang = haloAngles[i];
            const hx = Math.sin(ang) * L.rHalo;
            const hz = -0.02 * S + Math.cos(ang) * L.rHalo;
            makeStrutBetween(
                `drone_halo_strut_${i + 1}`,
                [hx * 0.86, L.hullY + L.hullH * 0.44, -0.02 * S + Math.cos(ang) * L.rHalo * 0.86],
                [hx, L.haloY - 0.01 * S, hz],
                [0.016 * S, 0.014 * S],
                matMetal,
                { embed: 0.018 * S, radialSeg: 8, parent: floatPivot }
            );
        }

        const antBase = makeMesh('drone_comms_base', makeRoundedBox(0.044 * S, 0.042 * S, 0.044 * S, 0.010 * S, 1, 2.4), matFrame);
        antBase.position.set(-L.rHalo * 0.92, L.haloY + 0.012 * S, -0.08 * S);
        floatPivot.add(antBase);

        makeStrutBetween(
            'drone_comms_whip',
            [-L.rHalo * 0.92, L.haloY + 0.02 * S, -0.08 * S],
            [-L.rHalo * 1.06, L.haloY + 0.24 * S, -0.14 * S],
            [0.011 * S, 0.005 * S],
            matMetal,
            { embed: 0.015 * S, radialSeg: 8, parent: floatPivot }
        );

        const antBeacon = makeMesh('drone_comms_beacon', new THREE.SphereGeometry(0.020 * S, 10, 8), matGlow, false);
        antBeacon.position.set(-L.rHalo * 1.06, L.haloY + 0.24 * S, -0.14 * S);
        floatPivot.add(antBeacon);
    }

    const matUnitBadge = makeCanvasDecal('mat_drone_badge', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(10, 20, w - 20, h - 40);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(10, 20, 28, h - 40);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SEC-07', w * 0.55, h * 0.52, w * 0.72);
    }, { width: decalRes, height: Math.round(decalRes * 0.5) });
    mountSurfaceDecal('drone_top_badge', hullUpper, matUnitBadge, [0.22 * S, 0.11 * S], {
        face: '+y', offsetUV: [0, -0.18 * S], surfaceOffset: 0.0045 * S, parent: floatPivot
    });

    const matRearStatus = makeCanvasDecal('mat_drone_rear_status', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161B22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#6E7A8A';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        for (let b = 0; b < 4; b++) {
            ctx2d.fillStyle = b < 3 ? glowHex : '#2E3642';
            ctx2d.fillRect(24 + b * 54, 34, 40, h - 68);
        }
    }, { width: decalRes, height: Math.round(decalRes * 0.5), transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.30 });
    mountSurfaceDecal('drone_rear_battery_ui', rearPack, matRearStatus, [0.18 * S, 0.08 * S], {
        face: '-z', offsetUV: [0, -0.055 * S], surfaceOffset: 0.0045 * S, parent: floatPivot
    });

    addSocket('turret_muzzle', recoilPivot, [0, 0, hasTwinStunner ? 0.125 * S : 0.085 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx_1', floatPivot, [L.nacelleX, L.nacelleY - L.shroudH * 0.52, L.nacelleZ], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', floatPivot, [-L.nacelleX, L.nacelleY - L.shroudH * 0.52, L.nacelleZ], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('port_a', floatPivot, [0, L.hullY + 0.095 * S, L.rearPackZ - 0.12 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([hullCore, hullUpper, hullBelly], { name: 'col_drone_hull', type: 'box', parentNode: floatPivot, layer: 'mechanism' });
    addAutoCollider(shroudMeshes, { name: 'col_drone_nacelles', type: 'box', parentNode: floatPivot, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_drone_turret', type: 'sphere', parentNode: turretYaw, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}