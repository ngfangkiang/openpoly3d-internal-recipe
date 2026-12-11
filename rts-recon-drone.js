// Asset: rts_recon_drone | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Quad-rotor tactical reconnaissance drone with 360-deg optical gimbal & optional dorsal radar pod.

export const meta = {
    id: 'rts_recon_drone',
    name: 'RTS Recon Drone',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'recon_scanner', 'aerial_drone'],
    sceneTags: ['rts', 'recon', 'drone', 'quadcopter', 'scanner', 'tactical', 'sci-fi', 'space'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_slate', options: ['tactical_slate', 'arctic_recon', 'desert_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        rotorSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasRadarPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Slate Recon', values: { colorway: 'tactical_slate', accentColor: '', bladeCount: 3, rotorSpread: 1.0, hasRadarPod: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stealth Micro Scout', values: { colorway: 'arctic_recon', accentColor: '', bladeCount: 2, rotorSpread: 0.85, hasRadarPod: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Desert AWACS', values: { colorway: 'desert_ops', accentColor: '', bladeCount: 4, rotorSpread: 1.18, hasRadarPod: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Ops Telemetry', values: { colorway: 'tactical_slate', accentColor: '#00E5FF', bladeCount: 3, rotorSpread: 1.05, hasRadarPod: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Fast Interceptor', values: { colorway: 'arctic_recon', accentColor: '#FF9E2C', bladeCount: 4, rotorSpread: 0.95, hasRadarPod: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_center', 'rts_supply_depot', 'rts_turret_bunker', 'rts_mobile_radar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_slate', 'arctic_recon', 'desert_ops'], 'tactical_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 2, 4, 3);
    const rotorSpread = clamp(options.rotorSpread, 0.85, 1.2, 1.0);
    const hasRadarPod = options.hasRadarPod !== undefined ? Boolean(options.hasRadarPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, rotorSpread, hasRadarPod, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_slate: { hull: '#46505E', trim: '#2A303A', frame: '#38404B', blade: '#B8C4D0', brass: '#D4A24C', rubber: '#22262D', glow: '#00E5FF', stripe: '#FF9E2C' },
        arctic_recon: { hull: '#DCE4EC', trim: '#3D4856', frame: '#525E6E', blade: '#2F6FD6', brass: '#D4A24C', rubber: '#252A32', glow: '#00E5FF', stripe: '#C93B4B' },
        desert_ops: { hull: '#C8A878', trim: '#4A3F33', frame: '#3A3E44', blade: '#8E98A4', brass: '#D4A24C', rubber: '#242321', glow: '#FF9E2C', stripe: '#3B8C5A' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spread: rotorSpread,
        hullY: 0.50 * S,
        hullHalfW: 0.23 * S,
        hullHalfH: 0.115 * S,
        hullHalfL: 0.54 * S,
        skidX: 0.30 * S,
        skidY: 0.042 * S,
        skidHalfL: 0.43 * S,
        rSkid: 0.024 * S,
        armX: 0.58 * S * rotorSpread,
        armZ: 0.52 * S * rotorSpread,
        rotorY: 0.56 * S,
        rShroud: 0.23 * S,
        rShroudIn: 0.202 * S,
        rBlade: 0.184 * S,
        rHub: 0.052 * S,
        gimbalY: 0.33 * S,
        gimbalZ: 0.34 * S,
        rGimbal: 0.095 * S,
        radarY: 0.75 * S,
        radarZ: -0.06 * S,
        rRadarHalfW: 0.19 * S
    });

    const sNose = [[-0.08 * S, -0.045 * S], [0.08 * S, -0.045 * S], [0.11 * S, 0.0], [0.075 * S, 0.055 * S], [-0.075 * S, 0.055 * S], [-0.11 * S, 0.0]];
    const sMid = [[-0.17 * S, -0.105 * S], [0.17 * S, -0.105 * S], [0.23 * S, -0.015 * S], [0.185 * S, 0.105 * S], [-0.185 * S, 0.105 * S], [-0.23 * S, -0.015 * S]];
    const sRear = [[-0.13 * S, -0.085 * S], [0.13 * S, -0.085 * S], [0.175 * S, 0.0], [0.14 * S, 0.085 * S], [-0.14 * S, 0.085 * S], [-0.175 * S, 0.0]];

    const matHull = makeMat('mat_drone_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.46,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_drone_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.12, hdrMetalness: 0.32,
        microKind: 'carbon_weave'
    });
    const matFrame = makeMat('mat_drone_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'metal'
    });
    const matBlade = makeMat('mat_drone_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88,
        aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_drone_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_drone_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_drone_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.25,
        transparent: true, opacity: 0.78, depthWrite: false
    });
    const matGlow = makeMat('mat_drone_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matCarapaceDecal = makeCanvasDecal('mat_drone_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(w * 0.08, h * 0.10, w * 0.84, h * 0.10);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 64px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RCN-04', w * 0.5, h * 0.52, w * 0.78);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(w * 0.10, h * 0.78, w * 0.80, h * 0.10);
    }, { width: 512, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });

    const matDialDecal = makeCanvasDecal('mat_drone_telemetry_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, -Math.PI * 0.75, Math.PI * 0.35); ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drone_hull) matByName.mat_drone_hull.color.set(p.hull);
        if (matByName.mat_drone_trim) matByName.mat_drone_trim.color.set(p.trim);
        if (matByName.mat_drone_frame) matByName.mat_drone_frame.color.set(p.frame);
        if (matByName.mat_drone_blade) matByName.mat_drone_blade.color.set(p.blade);
        if (matByName.mat_drone_beacon) {
            matByName.mat_drone_beacon.color.set(g);
            setDayEmissive(matByName.mat_drone_beacon, g, 0.35);
            setNightEmissive(matByName.mat_drone_beacon, g, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'chassis_root', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-360, 360], z: [-15, 15] }
    }));

    // --- 1. Sculpted Central Fuselage & Carapace ---
    const fuselageGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [[0, L.hullY, -L.hullHalfL], [0, L.hullY, -0.22 * S], [0, L.hullY, 0.20 * S], [0, L.hullY - 0.015 * S, L.hullHalfL]],
        [
            { t: 0.0, profile: sRear },
            { t: 0.30, profile: sMid },
            { t: 0.72, profile: sMid },
            { t: 1.0, profile: sNose }
        ],
        { tubularSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    ));
    const fuselageMesh = markNamedPart(makeMesh('drone_fuselage_core', fuselageGeo, matHull));
    chassisPivot.add(fuselageMesh);

    const carapaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.35 * S, 0.068 * S, 0.64 * S, 0.022 * S, 2, 2.35, 0.86));
    const carapaceMesh = markNamedPart(makeMesh('drone_dorsal_carapace', carapaceGeo, matTrim));
    carapaceMesh.position.set(0, L.hullY + 0.118 * S, -0.02 * S);
    chassisPivot.add(carapaceMesh);

    mountSurfaceDecal('drone_carapace_stencil', carapaceMesh, matCarapaceDecal, [0.24 * S, 0.13 * S], {
        face: '+y', offsetUV: [0, -0.15 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: chassisPivot
    });

    // Forward nose brow visor & recessed optical slit
    const noseBrow = makeMesh('drone_nose_brow', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.056 * S, 0.12 * S, 0.016 * S, 2, 2.4)), matTrim);
    noseBrow.position.set(0, L.hullY + 0.01 * S, L.hullHalfL - 0.03 * S);
    chassisPivot.add(noseBrow);

    const noseVisor = makeMesh('drone_nose_scanner_strip', makeRoundedBox(0.15 * S, 0.024 * S, 0.036 * S, 0.008 * S, 1, 2.4), matGlow, false);
    noseVisor.position.set(0, L.hullY + 0.01 * S, L.hullHalfL + 0.024 * S);
    chassisPivot.add(noseVisor);

    // Side recessed intake vents (upAxis '+x' / '-x', zero manual 90-deg rotation)
    const intakeL = makeMesh('drone_side_intake_l', makeRecessedPanel(0.045 * S, 0.095 * S, 0.34 * S, 0.018 * S, 0.022 * S, 0.008 * S, { upAxis: '+x' }), matFrame);
    intakeL.position.set(L.hullHalfW - 0.015 * S, L.hullY - 0.005 * S, -0.04 * S);
    const intakeR = makeMesh('drone_side_intake_r', makeRecessedPanel(0.045 * S, 0.095 * S, 0.34 * S, 0.018 * S, 0.022 * S, 0.008 * S, { upAxis: '-x' }), matFrame);
    intakeR.position.set(-(L.hullHalfW - 0.015 * S), L.hullY - 0.005 * S, -0.04 * S);
    chassisPivot.add(intakeL, intakeR);

    // Rear hot-swap battery pack, cooling fins & vernier exhaust nozzles (back_34 detail)
    const batteryPack = markNamedPart(makeMesh('drone_rear_battery_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.13 * S, 0.14 * S, 0.02 * S, 2, 2.4)), matFrame));
    batteryPack.position.set(0, L.hullY + 0.005 * S, -L.hullHalfL - 0.03 * S);
    chassisPivot.add(batteryPack);

    const finGeo = makeRoundedBox(0.19 * S, 0.016 * S, 0.032 * S, 0.005 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`drone_rear_fin_${i + 1}`, finGeo, matTrim);
        fin.position.set(0, L.hullY - 0.032 * S + i * 0.034 * S, -L.hullHalfL - 0.105 * S);
        chassisPivot.add(fin);
    }
    finGeo.dispose();

    const nozzleGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.048 * S, 0.045 * S], [0.034 * S, 0.085 * S], [0, 0.085 * S]], 12);
    nozzleGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const noz = makeMesh(`drone_exhaust_nozzle_${sgn > 0 ? 'l' : 'r'}`, nozzleGeo, matBrass);
        noz.position.set(sgn * 0.095 * S, L.hullY - 0.055 * S, -L.hullHalfL - 0.02 * S);
        chassisPivot.add(noz);
    }
    nozzleGeo.dispose();

    // Rear-top circular telemetry dial bezel + clipCircle decal
    const dialBezelGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.028 * S], [0.058 * S, 0.036 * S], [0, 0.036 * S]], 16);
    const dialBezel = makeMesh('drone_telemetry_bezel', dialBezelGeo, matBrass);
    dialBezel.position.set(0, L.hullY + 0.148 * S, -0.25 * S);
    chassisPivot.add(dialBezel);
    mountSurfaceDecal('drone_telemetry_dial', dialBezel, matDialDecal, [0.102 * S, 0.102 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: chassisPivot
    });
    dialBezelGeo.dispose();

    // --- 2. Grounded Twin Landing Skids & Struts ---
    const skidMeshes = [];
    const padGeo = makeRoundedBox(0.068 * S, 0.028 * S, 0.11 * S, 0.01 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const skidRail = makeStrutBetween(
            `drone_skid_rail_${side}`,
            [sgn * L.skidX, L.skidY, -L.skidHalfL],
            [sgn * L.skidX, L.skidY, L.skidHalfL],
            L.rSkid, matFrame, { embed: 0.006 * S, radialSeg: 10, parent: chassisPivot }
        );
        skidMeshes.push(skidRail);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'r';
            const pad = makeMesh(`drone_skid_pad_${side}_${zTag}`, padGeo, matRubber);
            pad.position.set(sgn * L.skidX, 0.014 * S, zSgn * (L.skidHalfL - 0.06 * S));
            chassisPivot.add(pad);
            skidMeshes.push(pad);

            const strut = makeStrutBetween(
                `drone_landing_strut_${side}_${zTag}`,
                [sgn * L.skidX, L.skidY + 0.008 * S, zSgn * 0.22 * S],
                [sgn * 0.15 * S, L.hullY - 0.075 * S, zSgn * 0.18 * S],
                [0.019 * S, 0.024 * S], matFrame, { embed: 0.026 * S, radialSeg: 8, parent: chassisPivot }
            );
            skidMeshes.push(strut);
        }
    }
    padGeo.dispose();

    // --- 3. Quad-Rotor Booms, Shrouds & Spinning Rotors ---
    const shroudGeo = makeLatheProfile([
        [L.rShroudIn, -0.042 * S], [L.rShroud, -0.036 * S], [L.rShroud + 0.008 * S, 0.0],
        [L.rShroud, 0.038 * S], [L.rShroudIn, 0.044 * S], [L.rShroudIn - 0.004 * S, 0.0], [L.rShroudIn, -0.042 * S]
    ], 20);
    const motorGeo = makeLatheProfile([
        [0, -0.048 * S], [0.056 * S, -0.048 * S], [0.062 * S, -0.012 * S],
        [0.054 * S, 0.032 * S], [0, 0.032 * S]
    ], 12);
    const hubCapGeo = makeLatheProfile([[0, -0.014 * S], [L.rHub, -0.014 * S], [L.rHub * 0.85, 0.022 * S], [0.018 * S, 0.034 * S], [0, 0.034 * S]], 12);
    const bladePts = [[0.028 * S, -0.022 * S], [L.rBlade, -0.014 * S], [L.rBlade + 0.008 * S, 0.0], [L.rBlade, 0.016 * S], [0.028 * S, 0.024 * S]];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.010 * S, 0.003 * S, { axis: 'y', bevelSegments: 1 }));
    const strobeGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);

    const rotors = [
        { tag: 'fl', sx: 1, sz: 1, rpm: 240 },
        { tag: 'fr', sx: -1, sz: 1, rpm: -240 },
        { tag: 'rl', sx: 1, sz: -1, rpm: -240 },
        { tag: 'rr', sx: -1, sz: -1, rpm: 240 }
    ];

    for (const r of rotors) {
        const rx = r.sx * L.armX;
        const rz = r.sz * L.armZ;

        // Structural boom arm from hull shoulder to rotor shroud
        makeStrutBetween(
            `drone_rotor_boom_${r.tag}`,
            [r.sx * 0.16 * S, L.hullY + 0.02 * S, r.sz * 0.20 * S],
            [rx - r.sx * (L.rShroud * 0.88), L.rotorY, rz - r.sz * (L.rShroud * 0.88)],
            [0.036 * S, 0.028 * S], matTrim, { embed: 0.032 * S, radialSeg: 8, parent: chassisPivot }
        );

        const shroudMesh = markNamedPart(makeMesh(`drone_rotor_shroud_${r.tag}`, shroudGeo, matHull));
        shroudMesh.position.set(rx, L.rotorY, rz);
        chassisPivot.add(shroudMesh);

        const motorMesh = makeMesh(`drone_rotor_motor_${r.tag}`, motorGeo, matFrame);
        motorMesh.position.set(rx, L.rotorY - 0.01 * S, rz);
        chassisPivot.add(motorMesh);

        // 3 stator struts bridging shroud inner wall to motor bell
        for (let k = 0; k < 3; k++) {
            const ang = (k / 3) * Math.PI * 2 + Math.PI * 0.25;
            makeStrutBetween(
                `drone_stator_${r.tag}_${k + 1}`,
                [rx + Math.cos(ang) * 0.048 * S, L.rotorY - 0.024 * S, rz + Math.sin(ang) * 0.048 * S],
                [rx + Math.cos(ang) * (L.rShroudIn + 0.012 * S), L.rotorY - 0.020 * S, rz + Math.sin(ang) * (L.rShroudIn + 0.012 * S)],
                0.011 * S, matFrame, { embed: 0.012 * S, radialSeg: 6, parent: chassisPivot }
            );
        }

        // Outer nav strobe beacon
        const strobe = makeMesh(`drone_nav_strobe_${r.tag}`, strobeGeo, matGlow, false);
        strobe.position.set(rx + r.sx * (L.rShroud * 0.74), L.rotorY + 0.032 * S, rz + r.sz * (L.rShroud * 0.74));
        chassisPivot.add(strobe);

        // Spinning rotor pivot centered strictly at [0,0,0] local
        const rPivot = markNamedPart(mountPivotAtLocal(`rotor_${r.tag}_pivot`, chassisPivot, [rx, L.rotorY + 0.018 * S, rz], {
            role: 'rotor_spin', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: r.rpm, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        rPivot.add(makeMesh(`drone_rotor_hub_${r.tag}`, hubCapGeo, matBrass));

        for (let b = 0; b < bladeCount; b++) {
            const bMesh = makeMesh(`drone_rotor_blade_${r.tag}_${b + 1}`, bladeGeo, matBlade);
            bMesh.rotation.y = (b / bladeCount) * Math.PI * 2;
            bMesh.rotation.x = r.rpm > 0 ? 0.14 : -0.14;
            rPivot.add(bMesh);
        }
    }
    shroudGeo.dispose();
    motorGeo.dispose();
    hubCapGeo.dispose();
    bladeGeo.dispose();
    strobeGeo.dispose();

    // --- 4. Under-Nose 360-Deg Recon Optical Gimbal (turret_yaw_pivot -> barrel_pitch_pivot) ---
    const gimbalBase = makeMesh('drone_gimbal_mount', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.062 * S, 0.055 * S], [0, 0.055 * S]], 12), matFrame);
    gimbalBase.position.set(0, L.gimbalY + 0.052 * S, L.gimbalZ);
    chassisPivot.add(gimbalBase);

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.gimbalY + 0.04 * S, L.gimbalZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const yokeBridge = makeMesh('drone_gimbal_yoke_top', makeRoundedBox(0.19 * S, 0.026 * S, 0.062 * S, 0.008 * S, 1, 2.4), matTrim);
    yokeBridge.position.set(0, 0.0, 0);
    turretYawPivot.add(yokeBridge);

    const yokeArmGeo = makeRoundedBox(0.024 * S, 0.105 * S, 0.052 * S, 0.008 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const arm = makeMesh(`drone_gimbal_yoke_${sgn > 0 ? 'l' : 'r'}`, yokeArmGeo, matFrame);
        arm.position.set(sgn * 0.088 * S, -0.048 * S, 0);
        turretYawPivot.add(arm);
    }
    yokeArmGeo.dispose();

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, -0.072 * S, 0], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-45, 15] }
    }));

    const opticsPod = markNamedPart(makeMesh('drone_optics_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.115 * S, 0.145 * S, 0.032 * S, 2, 2.35)), matHull));
    barrelPitchPivot.add(opticsPod);

    const lensBarrelGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.046 * S, 0.034 * S], [0.036 * S, 0.042 * S], [0, 0.042 * S]], 14);
    lensBarrelGeo.rotateX(Math.PI * 0.5);
    const mainLensBarrel = makeMesh('drone_optics_barrel_main', lensBarrelGeo, matBrass);
    mainLensBarrel.position.set(0.022 * S, 0.006 * S, 0.065 * S);
    barrelPitchPivot.add(mainLensBarrel);
    lensBarrelGeo.dispose();

    const mainLensGlass = makeMesh('drone_optics_lens_glass', new THREE.SphereGeometry(0.034 * S, 12, 10), matGlass, false);
    mainLensGlass.scale.set(1, 1, 0.45);
    mainLensGlass.position.set(0.022 * S, 0.006 * S, 0.102 * S);
    barrelPitchPivot.add(mainLensGlass);

    const flirBezel = makeMesh('drone_optics_flir_bezel', makeRoundedBox(0.042 * S, 0.042 * S, 0.028 * S, 0.008 * S, 1, 2.4), matFrame);
    flirBezel.position.set(-0.042 * S, 0.012 * S, 0.070 * S);
    const laserLens = makeMesh('drone_optics_laser_emitter', new THREE.SphereGeometry(0.014 * S, 8, 6), matGlow, false);
    laserLens.position.set(-0.042 * S, -0.026 * S, 0.076 * S);
    barrelPitchPivot.add(flirBezel, laserLens);

    // --- 5. Structure Knob (`hasRadarPod`): Dorsal Spinning Radar Array + Asymmetric Telemetry ---
    if (hasRadarPod) {
        const radarPedestal = makeMesh('drone_radar_pedestal', makeLatheProfile([
            [0, 0], [0.078 * S, 0], [0.068 * S, 0.065 * S], [0.052 * S, 0.095 * S], [0, 0.095 * S]
        ], 14), matFrame);
        radarPedestal.position.set(0, L.hullY + 0.142 * S, L.radarZ);
        chassisPivot.add(radarPedestal);

        const radarPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', chassisPivot, [0, L.radarY, L.radarZ], {
            role: 'radar_scanner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 32, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const radarBar = markNamedPart(makeMesh('drone_radar_array_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.rRadarHalfW * 2.0, 0.058 * S, 0.076 * S, 0.016 * S, 2, 2.4)), matBlade));
        radarPivot.add(radarBar);

        const radarFace = makeMesh('drone_radar_emitter_face', makeRoundedBox(L.rRadarHalfW * 1.65, 0.026 * S, 0.016 * S, 0.005 * S, 1, 2.4), matGlow, false);
        radarFace.position.set(0, 0, 0.036 * S);
        radarPivot.add(radarFace);

        // Hero asymmetry: rear-right high-gain telemetry pod & whip antenna (strictly outside radar & rotor sweep)
        const antBase = makeMesh('drone_telemetry_pod_r', makeRoundedBox(0.068 * S, 0.078 * S, 0.11 * S, 0.016 * S, 1, 2.4), matBrass);
        antBase.position.set(-0.155 * S, L.hullY + 0.088 * S, -0.39 * S);
        chassisPivot.add(antBase);

        makeStrutBetween(
            'drone_whip_antenna_r',
            [-0.155 * S, L.hullY + 0.12 * S, -0.41 * S],
            [-0.185 * S, L.hullY + 0.36 * S, -0.47 * S],
            [0.011 * S, 0.005 * S], matFrame, { embed: 0.015 * S, radialSeg: 6, parent: chassisPivot }
        );
        const antTip = makeMesh('drone_antenna_tip_r', new THREE.SphereGeometry(0.015 * S, 8, 6), matGlow, false);
        antTip.position.set(-0.185 * S, L.hullY + 0.365 * S, -0.47 * S);
        chassisPivot.add(antTip);
    } else {
        const stealthCap = markNamedPart(makeMesh('drone_stealth_gps_dome', makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.088 * S, 0.024 * S], [0.055 * S, 0.044 * S], [0, 0.048 * S]
        ], 14), matHull));
        stealthCap.position.set(0, L.hullY + 0.148 * S, L.radarZ);
        chassisPivot.add(stealthCap);
    }

    // Asymmetric left-side tactical transponder plate (always present for silhouette interest)
    const transponderL = makeMesh('drone_transponder_l', makeRoundedBox(0.036 * S, 0.052 * S, 0.13 * S, 0.008 * S, 1, 2.4), matBrass);
    transponderL.position.set(0.18 * S, L.hullY + 0.075 * S, -0.32 * S);
    chassisPivot.add(transponderL);

    // --- 6. Standard Sockets & Analytical Colliders ---
    addSocket('turret_muzzle', barrelPitchPivot, [0, 0, 0.115 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', chassisPivot, [0, L.hullY + 0.005 * S, -L.hullHalfL - 0.11 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', chassisPivot, [0, L.hullY - 0.055 * S, -L.hullHalfL - 0.11 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([fuselageMesh, carapaceMesh, batteryPack], { name: 'col_drone_hull', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    addAutoCollider(skidMeshes, { name: 'col_drone_skids', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    addAutoCollider(opticsPod, { name: 'col_drone_gimbal', type: 'sphere', parentNode: barrelPitchPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}