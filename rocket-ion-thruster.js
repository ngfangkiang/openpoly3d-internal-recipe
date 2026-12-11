// Asset: rocket_ion_thruster | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Concentric Z-axis magnetic accelerator rotor, ion plasma core, cooling shrouds, cryo-xenon tank & telemetry gauge.

export const meta = {
    id: 'rocket_ion_thruster',
    name: 'Rocket Ion Thruster',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_thruster'],
    sceneTags: ['rocket', 'ion', 'thruster', 'engine', 'spacecraft', 'propulsion', 'scifi', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titanium_stealth', 'solar_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasCoolingShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Ion Drive',
            values: { colorway: 'orbital_white', accentColor: '', coilCount: 8, hasCoolingShroud: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Micro-Thruster',
            values: { colorway: 'titanium_stealth', accentColor: '', coilCount: 6, hasCoolingShroud: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Deep-Space Drive',
            values: { colorway: 'solar_brass', accentColor: '', coilCount: 12, hasCoolingShroud: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Plasma Ignition',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', coilCount: 10, hasCoolingShroud: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Exposed Core Testbed',
            values: { colorway: 'titanium_stealth', accentColor: '#FF9E2C', coilCount: 10, hasCoolingShroud: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cryo_xenon_fuel_pod', 'orbital_gimbal_mount', 'deep_space_reactor_core', 'launch_pad_umbilical_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titanium_stealth', 'solar_brass'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilCount = clampInt(options.coilCount, 6, 12, 8);
    const hasCoolingShroud = options.hasCoolingShroud !== undefined ? Boolean(options.hasCoolingShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilCount, hasCoolingShroud, nightMode, scale: S });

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
        orbital_white: {
            hull: '#DCE4EC',
            frame: '#3A414A',
            metal: '#B8C4D0',
            rotor: '#8EA4BC',
            trim: '#D4A24C',
            base: '#252932',
            glow: '#00E5FF'
        },
        titanium_stealth: {
            hull: '#4A5260',
            frame: '#2B303A',
            metal: '#8A96A6',
            rotor: '#6F7D8F',
            trim: '#C93B4B',
            base: '#1E222A',
            glow: '#FF9E2C'
        },
        solar_brass: {
            hull: '#D8CFC0',
            frame: '#3B3632',
            metal: '#D4A24C',
            rotor: '#E0B45C',
            trim: '#2F6FD6',
            base: '#262422',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        coilCount,
        hasCoolingShroud,
        baseW: 1.48 * S,
        baseH: 0.16 * S,
        baseD: 1.38 * S,
        axleY: 0.78 * S,
        barrelZ: -0.18 * S,
        rBarrel: 0.34 * S,
        rNozzleThroat: 0.25 * S,
        rNozzleExit: 0.42 * S,
        rotorZ: 0.24 * S,
        rRotorInner: 0.30 * S,
        rRotorOuter: 0.44 * S,
        coreZ: 0.48 * S,
        nozzleExitZ: 0.72 * S,
        portX: 0.62 * S,
        tankX: 0.56 * S,
        tankZ: -0.32 * S,
        rTank: 0.13 * S
    });

    const smooth = roleProfile.smoothness || 2.4;

    const matHull = makeMat('mat_ion_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.28,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_ion_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_ion_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_ion_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matTrim = makeMat('mat_ion_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBase = makeMat('mat_ion_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_ion_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.40, depthWrite: false
    });
    const matCore = makeMat('mat_ion_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ion_hull) matByName.mat_ion_hull.color.set(p.hull);
        if (matByName.mat_ion_frame) matByName.mat_ion_frame.color.set(p.frame);
        if (matByName.mat_ion_metal) matByName.mat_ion_metal.color.set(p.metal);
        if (matByName.mat_ion_rotor) matByName.mat_ion_rotor.color.set(p.rotor);
        if (matByName.mat_ion_trim) matByName.mat_ion_trim.color.set(p.trim);
        if (matByName.mat_ion_base) matByName.mat_ion_base.color.set(p.base);
        if (matByName.mat_ion_core) {
            matByName.mat_ion_core.color.set(g);
            setDayEmissive(matByName.mat_ion_core, g, 0.38);
            setNightEmissive(matByName.mat_ion_core, g, 1.60);
        }
    });

    // 1. Primary Test-Stand Base Plinth & Leveling Feet
    const basePlinth = markNamedPart(makeMesh(
        'ion_test_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, smooth)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, -0.06 * S);
    animGroup.add(basePlinth);

    const deckPlate = makeMesh(
        'ion_deck_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, 0.032 * S, L.baseD - 0.14 * S, 0.012 * S, 1, smooth)),
        matFrame
    );
    deckPlate.position.set(0, L.baseH + 0.014 * S, -0.06 * S);
    animGroup.add(deckPlate);

    const boltGeo = makeRoundedBox(0.062 * S, 0.038 * S, 0.062 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`ion_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH + 0.032 * S, -0.06 * S + sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Twin Sculpted Cradle Yokes Supporting Main Barrel
    const cradlePts = [
        [-0.44 * S, 0], [0.44 * S, 0], [0.36 * S, 0.48 * S],
        [0.24 * S, 0.54 * S], [0.16 * S, 0.38 * S], [-0.16 * S, 0.38 * S],
        [-0.24 * S, 0.54 * S], [-0.36 * S, 0.48 * S]
    ];
    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, 0.11 * S, 0.016 * S, { axis: 'z', bevelSegments: 2 }));
    const cradleRear = markNamedPart(makeMesh('ion_cradle_rear', cradleGeo, matFrame));
    cradleRear.position.set(0, L.baseH + 0.01 * S, -0.44 * S);
    const cradleFront = markNamedPart(makeMesh('ion_cradle_front', cradleGeo, matFrame));
    cradleFront.position.set(0, L.baseH + 0.01 * S, -0.04 * S);
    animGroup.add(cradleRear, cradleFront);
    cradleGeo.dispose();

    // Longitudinal tie-beams linking cradles
    for (const sx of [-1, 1]) {
        const tieBeam = makeMesh(
            `ion_cradle_tie_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.065 * S, 0.08 * S, 0.50 * S, 0.012 * S, 1, 2.4),
            matFrame
        );
        tieBeam.position.set(sx * 0.33 * S, L.baseH + 0.24 * S, -0.24 * S);
        animGroup.add(tieBeam);
    }

    // 3. Main Ion Thruster Barrel & Rear Injector Bulkhead (Lathe +Y -> +Z via rotateX(+PI/2))
    const barrelProfile = [
        [0, -0.66 * S],
        [0.24 * S, -0.66 * S],
        [0.30 * S, -0.58 * S],
        [0.34 * S, -0.48 * S],
        [0.36 * S, -0.44 * S],
        [0.36 * S, -0.06 * S],
        [0.34 * S, 0.02 * S],
        [0.29 * S, 0.10 * S],
        [0.26 * S, 0.16 * S],
        [0, 0.16 * S]
    ];
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelProfile, 24));
    barrelGeo.rotateX(Math.PI * 0.5);
    const mainBarrel = markNamedPart(makeMesh('ion_main_barrel', barrelGeo, matHull));
    mainBarrel.position.set(0, L.axleY, 0);
    animGroup.add(mainBarrel);
    barrelGeo.dispose();

    // Structural clamping bands around barrel
    const bandGeo = makeLatheProfile([
        [0.34 * S, -0.032 * S], [0.382 * S, -0.032 * S],
        [0.382 * S, 0.032 * S], [0.34 * S, 0.032 * S]
    ], 24);
    bandGeo.rotateX(Math.PI * 0.5);
    for (const [idx, zPos] of [-0.42 * S, -0.18 * S, -0.02 * S].entries()) {
        const band = makeMesh(`ion_barrel_band_${idx + 1}`, bandGeo, idx === 1 ? matTrim : matFrame);
        band.position.set(0, L.axleY, zPos);
        animGroup.add(band);
    }
    bandGeo.dispose();

    // 4. Sculpted Flared Ion Bell Nozzle (Deep recessed chamber + exterior rib)
    const nozzleProfile = [
        [0, 0.12 * S],
        [0.26 * S, 0.12 * S],
        [0.27 * S, 0.28 * S],
        [0.33 * S, 0.44 * S],
        [0.42 * S, 0.68 * S],
        [0.43 * S, 0.72 * S],
        [0.38 * S, 0.72 * S],
        [0.34 * S, 0.62 * S],
        [0.26 * S, 0.42 * S],
        [0.20 * S, 0.28 * S],
        [0, 0.28 * S]
    ];
    const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile(nozzleProfile, 28));
    nozzleGeo.rotateX(Math.PI * 0.5);
    const bellNozzle = markNamedPart(makeMesh('ion_bell_nozzle', nozzleGeo, matMetal));
    bellNozzle.position.set(0, L.axleY, 0);
    animGroup.add(bellNozzle);
    nozzleGeo.dispose();

    // Nozzle lip reinforcement ring
    const lipGeo = new THREE.TorusGeometry(0.415 * S, 0.022 * S, 10, 28);
    const nozzleLip = makeMesh('ion_nozzle_lip_ring', lipGeo, matFrame);
    nozzleLip.position.set(0, L.axleY, L.nozzleExitZ - 0.015 * S);
    animGroup.add(nozzleLip);
    lipGeo.dispose();

    // 5. Concentric Spinning Magnetic Accelerator Rotor (`rotor_pivot` along Z, aoAxis: 'radial_z')
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.rotorZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogRingGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(L.coilCount, L.rRotorOuter, L.rRotorOuter * 0.84, 0.42), 0.10 * S, 0.014 * S, {
            axis: 'z', bevelSegments: 1
        })
    );
    rotorPivot.add(markNamedPart(makeMesh('ion_accelerator_ring', cogRingGeo, matRotor)));
    cogRingGeo.dispose();

    const slipCollarGeo = makeLatheProfile([
        [0.26 * S, -0.07 * S], [0.33 * S, -0.07 * S],
        [0.33 * S, 0.07 * S], [0.26 * S, 0.07 * S]
    ], 20);
    slipCollarGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('ion_rotor_slip_collar', slipCollarGeo, matFrame));
    slipCollarGeo.dispose();

    const vaneGeo = makeRoundedBox(0.042 * S, 0.095 * S, 0.13 * S, 0.008 * S, 1, 2.4);
    for (let i = 0; i < L.coilCount; i++) {
        const ang = (i / L.coilCount) * Math.PI * 2;
        const vane = makeMesh(`ion_coil_vane_${i + 1}`, vaneGeo, matRotor);
        vane.position.set(Math.cos(ang) * (L.rRotorOuter * 0.86), Math.sin(ang) * (L.rRotorOuter * 0.86), 0);
        vane.rotation.z = ang - Math.PI * 0.5;
        rotorPivot.add(vane);
    }
    vaneGeo.dispose();

    // 6. Standard Energy Core Node (`core_pivot` inside bell nozzle throat)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.axleY, L.coreZ], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cathodeDome = markNamedPart(makeMesh('ion_plasma_core', new THREE.SphereGeometry(0.145 * S, 16, 12), matCore, false));
    cathodeDome.scale.set(1, 1, 0.65);
    cathodeDome.position.set(0, 0, -0.09 * S);
    corePivot.add(cathodeDome);

    const gridRingOuter = makeMesh('ion_emitter_ring_outer', new THREE.TorusGeometry(0.24 * S, 0.016 * S, 8, 24), matCore, false);
    gridRingOuter.position.set(0, 0, 0.04 * S);
    const gridRingInner = makeMesh('ion_emitter_ring_inner', new THREE.TorusGeometry(0.14 * S, 0.013 * S, 8, 20), matCore, false);
    gridRingInner.position.set(0, 0, 0.06 * S);
    corePivot.add(gridRingOuter, gridRingInner);

    const gridBarGeo = makeRoundedBox(0.46 * S, 0.020 * S, 0.020 * S, 0.005 * S, 1, 2.4);
    for (let b = 0; b < 3; b++) {
        const bar = makeMesh(`ion_cathode_bar_${b + 1}`, gridBarGeo, matMetal);
        bar.position.set(0, 0, 0.04 * S);
        bar.rotation.z = (b / 3) * Math.PI;
        corePivot.add(bar);
    }
    gridBarGeo.dispose();

    // 7. Side Propellant Manifold Flanges & Cryo Feed Pipes (`port_a`, `port_b`)
    const flangeGeo = makeLatheProfile([
        [0.08 * S, 0], [0.155 * S, 0], [0.155 * S, 0.042 * S],
        [0.115 * S, 0.042 * S], [0.115 * S, 0.19 * S], [0.08 * S, 0.19 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`ion_manifold_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.portX - 0.19 * S), L.axleY, L.barrelZ);
        animGroup.add(port);

        const pipeCurve = [
            [sgn * 0.44 * S, L.axleY, L.barrelZ],
            [sgn * 0.46 * S, L.axleY - 0.14 * S, L.barrelZ - 0.12 * S],
            [sgn * 0.34 * S, L.axleY - 0.20 * S, -0.44 * S],
            [sgn * 0.24 * S, L.axleY - 0.12 * S, -0.52 * S]
        ];
        const feedPipe = makeMesh(`ion_cryo_pipe_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(pipeCurve, 0.032 * S, 14, 10), matMetal);
        animGroup.add(feedPipe);
    }
    flangeGeo.dispose();

    // 8. Optional Armored Radiator Cooling Shrouds (`hasCoolingShroud` structure knob)
    if (L.hasCoolingShroud) {
        const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.075 * S, 0.56 * S, 0.018 * S, 2, smooth));
        const finGeo = makeRoundedBox(0.026 * S, 0.068 * S, 0.48 * S, 0.006 * S, 1, 2.5);
        for (const sy of [-1, 1]) {
            const tag = sy > 0 ? 'top' : 'bot';
            const shroudY = L.axleY + sy * (L.rBarrel + 0.13 * S);
            if (sy < 0 && shroudY < L.baseH + 0.10 * S) continue;
            const shroud = markNamedPart(makeMesh(`ion_cooling_shroud_${tag}`, shroudGeo, matHull));
            shroud.position.set(0, shroudY, -0.20 * S);
            animGroup.add(shroud);

            for (const sx of [-1, 1]) {
                makeStrutBetween(
                    `ion_shroud_strut_${tag}_${sx > 0 ? 'l' : 'r'}`,
                    [sx * 0.13 * S, L.axleY + sy * (L.rBarrel - 0.03 * S), -0.20 * S],
                    [sx * 0.13 * S, shroudY - sy * 0.02 * S, -0.20 * S],
                    0.024 * S, matFrame, { embed: 0.015 * S, parent: animGroup }
                );
            }
            for (let f = -1; f <= 1; f++) {
                const fin = makeMesh(`ion_shroud_fin_${tag}_${f + 2}`, finGeo, matMetal);
                fin.position.set(f * 0.11 * S, shroudY + sy * 0.058 * S, -0.20 * S);
                animGroup.add(fin);
            }
        }
        shroudGeo.dispose();
        finGeo.dispose();
    }

    // 9. Hero Asymmetry: Left-Side Cryo-Xenon Capacitor Tank + Telemetry Gauge Console
    const tankProfile = [
        [0, 0], [L.rTank * 0.85, 0], [L.rTank, 0.05 * S],
        [L.rTank, 0.52 * S], [L.rTank * 0.72, 0.60 * S],
        [0.045 * S, 0.60 * S], [0.045 * S, 0.66 * S], [0, 0.66 * S]
    ];
    const tankGeo = bakeConvexEdgeHighlight(makeLatheProfile(tankProfile, 18));
    const xenonTank = markNamedPart(makeMesh('ion_xenon_capacitor_tank', tankGeo, matTrim));
    xenonTank.position.set(L.tankX, L.baseH + 0.02 * S, L.tankZ);
    animGroup.add(xenonTank);
    tankGeo.dispose();

    const tankClampGeo = new THREE.TorusGeometry(L.rTank + 0.012 * S, 0.015 * S, 8, 18);
    tankClampGeo.rotateX(Math.PI * 0.5);
    for (const [ci, cy] of [0.22 * S, 0.44 * S].entries()) {
        const clampRing = makeMesh(`ion_tank_clamp_${ci + 1}`, tankClampGeo, matFrame);
        clampRing.position.set(L.tankX, L.baseH + cy, L.tankZ);
        animGroup.add(clampRing);
    }
    tankClampGeo.dispose();

    const tankHose = makeMesh(
        'ion_tank_feed_conduit',
        makeTaperedTube([
            [L.tankX, L.baseH + 0.64 * S, L.tankZ],
            [L.tankX - 0.08 * S, L.axleY + 0.12 * S, L.tankZ - 0.08 * S],
            [0.24 * S, L.axleY + 0.08 * S, -0.50 * S]
        ], 0.026 * S, 12, 8),
        matFrame
    );
    animGroup.add(tankHose);

    // Telemetry console with circular pressure gauge & status beacon (front-left plinth corner, clear of rotor sweep)
    const consoleBox = markNamedPart(makeMesh(
        'ion_telemetry_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.34 * S, 0.24 * S, 0.024 * S, 2, smooth)),
        matFrame
    ));
    consoleBox.position.set(0.54 * S, L.baseH + 0.18 * S, 0.32 * S);
    animGroup.add(consoleBox);

    const dialHostGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.105 * S, 0.032 * S], [0.095 * S, 0.038 * S], [0, 0.038 * S]
    ], 18);
    dialHostGeo.rotateX(Math.PI * 0.5);
    const dialBezel = makeMesh('ion_pressure_dial_bezel', dialHostGeo, matMetal);
    dialBezel.position.set(0.54 * S, L.baseH + 0.21 * S, 0.435 * S);
    animGroup.add(dialBezel);
    dialHostGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_ion_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.75, Math.PI * 1.9); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ION PSI', w * 0.5, h * 0.80, w * 0.65);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('ion_pressure_gauge_face', dialBezel, matGaugeDecal, [0.165 * S, 0.165 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const beaconBase = makeMesh(
        'ion_beacon_collar',
        makeLatheProfile([[0.062 * S, 0], [0.062 * S, 0.036 * S], [0.048 * S, 0.052 * S], [0, 0.052 * S]], 12),
        matMetal
    );
    beaconBase.position.set(0.54 * S, L.baseH + 0.34 * S, 0.32 * S);
    const beaconCore = makeMesh('ion_status_beacon', new THREE.SphereGeometry(0.048 * S, 12, 10), matCore, false);
    beaconCore.position.set(0.54 * S, L.baseH + 0.40 * S, 0.32 * S);
    const beaconDome = makeMesh('ion_beacon_glass_dome', new THREE.SphereGeometry(0.064 * S, 14, 10), matGlass, false);
    beaconDome.position.set(0.54 * S, L.baseH + 0.40 * S, 0.32 * S);
    animGroup.add(beaconBase, beaconCore, beaconDome);

    // 10. Rear Bulkhead Detail (`back_34` polish) & Top Lifting Lug (`top_down` polish)
    const rearHatch = markNamedPart(makeMesh(
        'ion_rear_service_hatch',
        makeRecessedPanel(0.32 * S, 0.32 * S, 0.08 * S, 0.045 * S, 0.035 * S, 0.010 * S, { upAxis: '-z' }),
        matFrame
    ));
    rearHatch.position.set(0, L.axleY, -0.66 * S);
    animGroup.add(rearHatch);

    const matStencilDecal = makeCanvasDecal('mat_ion_serial_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#222832';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('IX-09 ION', w * 0.5, h * 0.46, w * 0.84);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('HIGH FLUX', w * 0.5, h * 0.78, w * 0.84);
    }, { width: 256, height: 128, transparent: false });
    mountSurfaceDecal('ion_rear_stencil', rearHatch, matStencilDecal, [0.20 * S, 0.10 * S], {
        face: '-z', surfaceOffset: 0.005 * S, insideRecess: true, recessDepth: 0.032 * S, parent: animGroup
    });

    const lugBase = makeMesh('ion_lift_lug_base', makeRoundedBox(0.10 * S, 0.07 * S, 0.14 * S, 0.012 * S, 1, 2.4), matFrame);
    lugBase.position.set(0, L.axleY + L.rBarrel + 0.02 * S, -0.54 * S);
    const lugRing = makeMesh('ion_lift_lug_ring', new THREE.TorusGeometry(0.052 * S, 0.015 * S, 8, 16), matTrim);
    lugRing.rotation.y = Math.PI * 0.5;
    lugRing.position.set(0, L.axleY + L.rBarrel + 0.08 * S, -0.54 * S);
    animGroup.add(lugBase, lugRing);

    // 11. Hardware Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.axleY, L.barrelZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.axleY, L.barrelZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', corePivot, [0, 0, L.nozzleExitZ - L.coreZ], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([basePlinth, mainBarrel, xenonTank, consoleBox], {
        name: 'col_ion_thruster_body',
        type: 'box',
        parentNode: animGroup,
        layer: 'mechanism'
    });
    addAutoCollider([bellNozzle, rotorPivot], {
        name: 'col_ion_thruster_nozzle',
        type: 'capsule',
        axis: 'z',
        parentNode: animGroup,
        layer: 'mechanism'
    });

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