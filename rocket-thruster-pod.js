// Asset: rocket_thruster_pod | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Features: Spinning intake compressor rotor, gimbaled De Laval nozzle with dual telescoping pistons, cryogenic turbopump & gauge, optional radiator fins & aux oxidizer tank.

export const meta = {
    id: 'rocket_thruster_pod',
    name: 'Rocket Thruster Pod',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_thruster'],
    sceneTags: ['rocket', 'thruster', 'pod', 'engine', 'space', 'propulsion', 'scifi', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titanium_slate', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasRadiatorFins: { type: 'boolean', group: 'structure', default: true },
        hasAuxTank: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital White Pod', values: { colorway: 'orbital_white', accentColor: '', bladeCount: 8, hasRadiatorFins: true, hasAuxTank: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Core Thruster', values: { colorway: 'titanium_slate', accentColor: '', bladeCount: 6, hasRadiatorFins: false, hasAuxTank: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Booster Pod', values: { colorway: 'hazard_amber', accentColor: '', bladeCount: 12, hasRadiatorFins: true, hasAuxTank: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Active Ignition State', values: { colorway: 'orbital_white', accentColor: '#00E5FF', bladeCount: 10, hasRadiatorFins: true, hasAuxTank: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Slim Interceptor Pod', values: { colorway: 'titanium_slate', accentColor: '#FF9E2C', bladeCount: 8, hasRadiatorFins: true, hasAuxTank: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_fuel_tank', 'lunar_cargo_rover', 'space_docking_clamp', 'plasma_reactor_core'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeBeveledExtrude,
        buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titanium_slate', 'hazard_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 6, 12, 8);
    const hasRadiatorFins = options.hasRadiatorFins !== undefined ? Boolean(options.hasRadiatorFins) : true;
    const hasAuxTank = options.hasAuxTank !== undefined ? Boolean(options.hasAuxTank) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasRadiatorFins, hasAuxTank, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#E6ECF2', trim: '#3A414A', nozzle: '#525964', stripe: '#C93B4B', base: '#282D36', glow: '#00E5FF' },
        titanium_slate: { hull: '#586270', trim: '#2E343D', nozzle: '#7A828E', stripe: '#2F6FD6', base: '#22262E', glow: '#FF9E2C' },
        hazard_amber: { hull: '#D4A24C', trim: '#323842', nozzle: '#48505C', stripe: '#262A30', base: '#252930', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.26 * S,
        baseH: 0.16 * S,
        baseD: 1.48 * S,
        axleY: 0.78 * S,
        rHull: 0.42 * S,
        rIntake: 0.34 * S,
        rThroat: 0.19 * S,
        rNozzleLip: 0.38 * S,
        rTank: 0.20 * S,
        rGauge: 0.105 * S,
        hullFrontZ: 0.62 * S,
        hullRearZ: -0.44 * S,
        intakeZ: 0.60 * S,
        gimbalZ: -0.48 * S,
        nozzleLen: 0.68 * S
    });

    const matHull = makeMat('mat_pod_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.16, hdrMetalness: 0.34, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_pod_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matNozzle = makeMat('mat_pod_nozzle', 'metal_hardware', {
        color: pal.nozzle, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matRotor = makeMat('mat_pod_rotor', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matChrome = makeMat('mat_pod_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matStripe = makeMat('mat_pod_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.46, metalness: 0.08
    });
    const matBase = makeMat('mat_pod_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_pod_plasma', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pod_hull) matByName.mat_pod_hull.color.set(p.hull);
        if (matByName.mat_pod_trim) matByName.mat_pod_trim.color.set(p.trim);
        if (matByName.mat_pod_nozzle) matByName.mat_pod_nozzle.color.set(p.nozzle);
        if (matByName.mat_pod_stripe) matByName.mat_pod_stripe.color.set(p.stripe);
        if (matByName.mat_pod_base) matByName.mat_pod_base.color.set(p.base);
        if (matByName.mat_pod_plasma) {
            matByName.mat_pod_plasma.color.set(g);
            setDayEmissive(matByName.mat_pod_plasma, g, 0.35);
            setNightEmissive(matByName.mat_pod_plasma, g, 1.65);
        }
    });

    // 1. Heavy Test-Stand Cradle Base & Stanchions
    const cradleBase = markNamedPart(makeMesh('pod_cradle_base', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.5)), matBase));
    cradleBase.position.set(0, L.baseH * 0.5, 0.04 * S);
    animGroup.add(cradleBase);

    const boltGeo = makeRoundedBox(0.065 * S, 0.036 * S, 0.065 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const skid = makeMesh(`pod_cradle_pad_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.22 * S, 0.048 * S, L.baseD * 0.88, 0.014 * S, 2, 2.5), matTrim);
        skid.position.set(sx * (L.baseW * 0.39), L.baseH + 0.018 * S, 0.04 * S);
        animGroup.add(skid);
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`pod_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH + 0.044 * S, 0.04 * S + sz * (L.baseD * 0.36));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const stanchionPts = [
        [-0.46 * S, 0], [0.46 * S, 0],
        [0.34 * S, 0.44 * S], [0.22 * S, 0.44 * S],
        [0.16 * S, 0.34 * S], [-0.16 * S, 0.34 * S],
        [-0.22 * S, 0.44 * S], [-0.34 * S, 0.44 * S]
    ];
    const stanchionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stanchionPts, 0.14 * S, 0.016 * S, { axis: 'z', bevelSegments: 2 }));
    const stanchionF = markNamedPart(makeMesh('pod_stanchion_front', stanchionGeo, matTrim));
    stanchionF.position.set(0, L.baseH - 0.02 * S, 0.36 * S);
    const stanchionR = markNamedPart(makeMesh('pod_stanchion_rear', stanchionGeo, matTrim));
    stanchionR.position.set(0, L.baseH - 0.02 * S, -0.26 * S);
    animGroup.add(stanchionF, stanchionR);
    stanchionGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `pod_stanchion_brace_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.34 * S, L.baseH + 0.04 * S, 0.36 * S],
            [sx * 0.34 * S, L.baseH + 0.04 * S, -0.26 * S],
            0.036 * S, matNozzle, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // Dual Side Cryogenic Fuel Flange Ports
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.13 * S, 0.04 * S], [0.095 * S, 0.04 * S],
        [0.095 * S, 0.14 * S], [0.115 * S, 0.14 * S], [0.115 * S, 0.17 * S], [0, 0.17 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`pod_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matNozzle));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.baseW * 0.48), L.baseH * 0.56, 0.04 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 2. Primary Rocket Nacelle Hull & Fairings
    const nacelleGeo = makeLatheProfile([
        [0, L.hullRearZ - 0.04 * S],
        [L.rHull * 0.72, L.hullRearZ - 0.04 * S],
        [L.rHull * 0.88, L.hullRearZ + 0.06 * S],
        [L.rHull * 0.98, -0.18 * S],
        [L.rHull, 0.18 * S],
        [L.rHull * 0.95, 0.44 * S],
        [L.rHull * 0.82, L.hullFrontZ - 0.02 * S],
        [0, L.hullFrontZ - 0.02 * S]
    ], 22);
    nacelleGeo.rotateX(Math.PI * 0.5);
    const mainNacelle = markNamedPart(makeMesh('pod_main_nacelle', bakeConvexEdgeHighlight(nacelleGeo), matHull));
    mainNacelle.position.set(0, L.axleY, 0);
    animGroup.add(mainNacelle);

    const dorsalSpine = markNamedPart(makeMesh('pod_dorsal_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.14 * S, 0.86 * S, 0.03 * S, 2, 2.5)), matHull));
    dorsalSpine.position.set(0, L.axleY + L.rHull + 0.015 * S, 0.06 * S);
    animGroup.add(dorsalSpine);

    const ventralKeel = makeMesh('pod_ventral_keel', makeRoundedBox(0.32 * S, 0.14 * S, 0.78 * S, 0.026 * S, 2, 2.5), matTrim);
    ventralKeel.position.set(0, L.axleY - L.rHull - 0.01 * S, 0.06 * S);
    animGroup.add(ventralKeel);

    const stripeBand = makeMesh('pod_mission_band', makeLatheProfile([
        [L.rHull * 0.97, -0.02 * S], [L.rHull + 0.014 * S, -0.02 * S],
        [L.rHull + 0.014 * S, 0.14 * S], [L.rHull * 0.97, 0.14 * S], [L.rHull * 0.97, -0.02 * S]
    ], 22), matStripe);
    stripeBand.rotation.x = Math.PI * 0.5;
    stripeBand.position.set(0, L.axleY, 0.24 * S);
    animGroup.add(stripeBand);

    for (const sz of [-0.24 * S, 0.34 * S]) {
        const handle = makeMesh(`pod_dorsal_handle_${sz > 0 ? 'f' : 'r'}`, makeTaperedTube([
            [-0.10 * S, 0, 0], [-0.10 * S, 0.055 * S, 0], [0.10 * S, 0.055 * S, 0], [0.10 * S, 0, 0]
        ], 0.014 * S, 12, 8), matChrome);
        handle.position.set(0, L.axleY + L.rHull + 0.075 * S, sz);
        animGroup.add(handle);
    }

    // Recessed Side Vent Panels
    for (const sgn of [-1, 1]) {
        const sidePanel = makeMesh(
            `pod_side_panel_${sgn > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.08 * S, 0.22 * S, 0.44 * S, 0.03 * S, 0.032 * S, 0.01 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        sidePanel.position.set(sgn * (L.rHull - 0.015 * S), L.axleY + 0.02 * S, 0.08 * S);
        animGroup.add(sidePanel);
    }

    // Hull Stencil Decal on Dorsal Spine Top
    const matStencil = makeCanvasDecal('mat_pod_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = '#EEF4FA';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RT-09', w * 0.5, h * 0.48, w - 80);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('CRYO THRUSTER', w * 0.5, h * 0.76, w - 80);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.05 });
    mountSurfaceDecal('pod_dorsal_stencil', dorsalSpine, matStencil, [0.28 * S, 0.16 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 3. Front Intake Shroud & Concentric Spinning Compressor Rotor (rotor_pivot)
    const shroudGeo = makeLatheProfile([
        [L.rIntake * 0.90, -0.08 * S],
        [L.rHull * 0.88, -0.08 * S],
        [L.rHull * 0.90, 0.08 * S],
        [L.rIntake * 1.06, 0.14 * S],
        [L.rIntake * 0.94, 0.14 * S],
        [L.rIntake * 0.90, 0.06 * S],
        [L.rIntake * 0.90, -0.08 * S]
    ], 22);
    shroudGeo.rotateX(Math.PI * 0.5);
    const intakeShroud = markNamedPart(makeMesh('pod_intake_shroud', bakeConvexEdgeHighlight(shroudGeo), matTrim));
    intakeShroud.position.set(0, L.axleY, L.intakeZ);
    animGroup.add(intakeShroud);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.intakeZ + 0.02 * S], {
        role: 'turbine_rotor', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spinnerGeo = makeLatheProfile([
        [0, -0.06 * S], [0.11 * S, -0.06 * S], [0.105 * S, 0.02 * S],
        [0.065 * S, 0.11 * S], [0.022 * S, 0.15 * S], [0, 0.16 * S]
    ], 16);
    spinnerGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('pod_rotor_hub', spinnerGeo, matRotor)));

    const bladeGeo = makeRoundedBox(0.056 * S, L.rIntake * 0.72, 0.016 * S, 0.005 * S, 1, 2.4);
    for (let i = 0; i < bladeCount; i++) {
        const ang = (i / bladeCount) * Math.PI * 2;
        const holder = new THREE.Group();
        holder.rotation.z = ang;
        const blade = makeMesh(`pod_rotor_blade_${i + 1}`, bladeGeo, matRotor);
        blade.position.set(0, L.rIntake * 0.48, 0);
        blade.rotation.y = 0.42;
        holder.add(blade);
        rotorPivot.add(holder);
    }
    bladeGeo.dispose();

    // 4. Rear Gimbaled De Laval Rocket Nozzle (nozzle_pivot) + Dual Telescoping Pistons
    const gimbalCollarGeo = makeLatheProfile([
        [0, -0.08 * S], [L.rHull * 0.78, -0.08 * S], [L.rHull * 0.80, 0.08 * S], [0, 0.08 * S]
    ], 20);
    gimbalCollarGeo.rotateX(Math.PI * 0.5);
    const gimbalCollar = makeMesh('pod_gimbal_collar', gimbalCollarGeo, matTrim);
    gimbalCollar.position.set(0, L.axleY, L.gimbalZ + 0.04 * S);
    animGroup.add(gimbalCollar);

    const nozzlePivot = markNamedPart(mountPivotAtLocal('nozzle_pivot', animGroup, [0, L.axleY, L.gimbalZ], {
        role: 'gimbal_nozzle', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-12, 12], y: [-12, 12] }
    }));

    const bellGeo = makeLatheProfile([
        [0, 0.06 * S],
        [L.rThroat * 1.15, 0.06 * S],
        [L.rThroat, -0.06 * S],
        [L.rNozzleLip * 0.72, -0.26 * S],
        [L.rNozzleLip * 0.92, -0.48 * S],
        [L.rNozzleLip, -L.nozzleLen],
        [L.rNozzleLip - 0.036 * S, -L.nozzleLen],
        [L.rNozzleLip * 0.84, -0.48 * S],
        [L.rNozzleLip * 0.62, -0.26 * S],
        [L.rThroat * 0.78, -0.06 * S],
        [0, -0.06 * S]
    ], 24);
    bellGeo.rotateX(Math.PI * 0.5);
    nozzlePivot.add(markNamedPart(makeMesh('pod_nozzle_bell', bakeConvexEdgeHighlight(bellGeo), matNozzle)));

    const ribSpecs = [
        { r: L.rNozzleLip * 0.76, z: -0.28 * S },
        { r: L.rNozzleLip * 0.90, z: -0.45 * S },
        { r: L.rNozzleLip * 1.01, z: -0.62 * S }
    ];
    for (const [idx, rs] of ribSpecs.entries()) {
        const ribGeo = new THREE.TorusGeometry(rs.r, 0.016 * S, 8, 22);
        const rib = makeMesh(`pod_nozzle_rib_${idx + 1}`, ribGeo, matTrim);
        rib.position.set(0, 0, rs.z);
        nozzlePivot.add(rib);
        ribGeo.dispose();
    }

    const plasmaRingGeo = new THREE.TorusGeometry(L.rThroat * 0.76, 0.028 * S, 8, 20);
    const plasmaRing = makeMesh('pod_plasma_core_ring', plasmaRingGeo, matGlow, false);
    plasmaRing.position.set(0, 0, -0.14 * S);
    nozzlePivot.add(plasmaRing);
    plasmaRingGeo.dispose();

    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `pod_gimbal_piston_${sgn > 0 ? 'l' : 'r'}`,
            animGroup, [sgn * 0.34 * S, L.axleY + 0.15 * S, L.gimbalZ + 0.28 * S],
            nozzlePivot, [sgn * 0.28 * S, 0.13 * S, -0.28 * S],
            [0.032 * S, 0.018 * S],
            { cylinder: matTrim, rod: matChrome },
            { embed: 0.02 * S, maxStrokeRatio: 0.45 }
        );
    }

    // 5. Hero Asymmetry: +X Cryogenic Turbopump & Pressure Gauge | -X Avionics & Status Beacon
    const pumpGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.105 * S, 0.05 * S], [0.105 * S, 0.34 * S],
        [0.08 * S, 0.39 * S], [0, 0.39 * S]
    ], 14);
    const turbopump = markNamedPart(makeMesh('pod_turbopump_body', pumpGeo, matNozzle));
    turbopump.position.set(L.rHull + 0.09 * S, L.axleY - 0.18 * S, -0.18 * S);
    animGroup.add(turbopump);

    const feedPipe = makeMesh('pod_turbopump_pipe', makeTaperedTube([
        [L.rHull + 0.09 * S, L.axleY + 0.19 * S, -0.18 * S],
        [L.rHull + 0.09 * S, L.axleY + 0.28 * S, -0.24 * S],
        [L.rHull * 0.65, L.axleY + 0.24 * S, -0.36 * S]
    ], 0.028 * S, 14, 10), matChrome);
    animGroup.add(feedPipe);

    const gaugeHouseGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.06 * S], [L.rGauge * 0.94, 0.07 * S], [0, 0.07 * S]
    ], 18);
    gaugeHouseGeo.rotateZ(-Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('pod_gauge_housing', gaugeHouseGeo, matTrim));
    gaugeHousing.position.set(L.rHull + 0.14 * S, L.axleY + 0.06 * S, -0.18 * S);
    animGroup.add(gaugeHousing);

    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.96, 0.012 * S, 8, 18);
    gaugeRimGeo.rotateY(Math.PI * 0.5);
    const gaugeRim = makeMesh('pod_gauge_rim', gaugeRimGeo, matChrome);
    gaugeRim.position.set(L.rHull + 0.208 * S, L.axleY + 0.06 * S, -0.18 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const matGauge = makeCanvasDecal('mat_pod_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.6, 0.4); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.5);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.2 });
    mountSurfaceDecal('pod_pressure_gauge', gaugeHousing, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const avionicsBox = markNamedPart(makeMesh('pod_avionics_box', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.26 * S, 0.34 * S, 0.02 * S, 2, 2.5)), matTrim));
    avionicsBox.position.set(-(L.rHull + 0.04 * S), L.axleY + 0.08 * S, -0.20 * S);
    animGroup.add(avionicsBox);

    const beaconBase = makeMesh('pod_beacon_base', makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.055 * S, 0.04 * S], [0.042 * S, 0.06 * S], [0, 0.06 * S]
    ], 10), matNozzle);
    beaconBase.position.set(-(L.rHull + 0.04 * S), L.axleY + 0.20 * S, -0.20 * S);
    const beaconDome = makeMesh('pod_status_beacon', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false);
    beaconDome.position.set(-(L.rHull + 0.04 * S), L.axleY + 0.27 * S, -0.20 * S);
    animGroup.add(beaconBase, beaconDome);

    // 6. Optional Structural Knobs: Radiator Fins & Auxiliary Oxidizer Tank
    if (hasRadiatorFins) {
        const finPts = [
            [0, 0], [0.34 * S, 0.06 * S], [0.30 * S, 0.24 * S], [0.04 * S, 0.22 * S]
        ];
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.032 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
        for (const sgn of [-1, 1]) {
            for (const [fIdx, zPos] of [-0.14 * S, 0.14 * S, 0.36 * S].entries()) {
                const fin = makeMesh(`pod_radiator_fin_${sgn > 0 ? 'l' : 'r'}_${fIdx + 1}`, finGeo, matNozzle);
                fin.position.set(sgn * (L.rHull * 0.72), L.axleY + L.rHull * 0.62, zPos);
                fin.rotation.z = sgn > 0 ? 0.36 : Math.PI - 0.36;
                if (sgn < 0) fin.rotation.y = Math.PI;
                animGroup.add(fin);
            }
        }
        finGeo.dispose();
    }

    if (hasAuxTank) {
        const tankGeo = makeLatheProfile([
            [0, -0.28 * S], [L.rTank * 0.65, -0.25 * S], [L.rTank, -0.14 * S],
            [L.rTank, 0.14 * S], [L.rTank * 0.65, 0.25 * S], [0, 0.28 * S]
        ], 16);
        tankGeo.rotateX(Math.PI * 0.5);
        const auxTank = markNamedPart(makeMesh('pod_aux_oxidizer_tank', tankGeo, matStripe));
        auxTank.position.set(-(L.rHull + 0.15 * S), L.axleY - 0.16 * S, 0.14 * S);
        animGroup.add(auxTank);

        const bandGeo = new THREE.TorusGeometry(L.rTank + 0.008 * S, 0.014 * S, 8, 16);
        for (const [bIdx, bz] of [-0.10 * S, 0.10 * S].entries()) {
            const band = makeMesh(`pod_aux_tank_band_${bIdx + 1}`, bandGeo, matTrim);
            band.position.set(-(L.rHull + 0.15 * S), L.axleY - 0.16 * S, 0.14 * S + bz);
            animGroup.add(band);
        }
        bandGeo.dispose();

        const tankPipe = makeMesh('pod_aux_tank_feed', makeTaperedTube([
            [-(L.rHull + 0.15 * S), L.axleY - 0.16 * S, -0.14 * S],
            [-(L.rHull + 0.08 * S), L.axleY - 0.20 * S, -0.28 * S],
            [-0.22 * S, L.axleY - 0.18 * S, -0.38 * S]
        ], 0.024 * S, 12, 8), matChrome);
        animGroup.add(tankPipe);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.baseW * 0.48 + 0.17 * S), L.baseH * 0.56, 0.04 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.baseW * 0.48 + 0.17 * S, L.baseH * 0.56, 0.04 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', nozzlePivot, [0, 0, -(L.nozzleLen + 0.02 * S)], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([cradleBase, mainNacelle], { name: 'col_pod_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(nozzlePivot, { name: 'col_pod_nozzle', type: 'capsule', parentNode: nozzlePivot, axis: 'z', layer: 'mechanism' });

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