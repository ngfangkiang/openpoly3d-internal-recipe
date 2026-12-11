// Asset: crane_cable_hook | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (pulley sheave + 360° swivel hook + safety latch)

export const meta = {
    id: 'crane_cable_hook',
    name: 'Crane Cable Hook',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hoist_hook', 'pipe_ports'],
    sceneTags: ['crane', 'hook', 'cable', 'pulley', 'hoist', 'factory', 'industrial', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'factory_orange', 'forged_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sheaveCount: { type: 'number', group: 'structure', default: 1, min: 1, max: 2, step: 1 },
        spokeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasBumperGuards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Yellow Single-Sheave',
            values: { colorway: 'hazard_yellow', accentColor: '', sheaveCount: 1, spokeCount: 6, hasBumperGuards: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Forged Rigging Hook',
            values: { colorway: 'forged_steel', accentColor: '', sheaveCount: 1, spokeCount: 4, hasBumperGuards: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Twin-Sheave 50T Block',
            values: { colorway: 'factory_orange', accentColor: '', sheaveCount: 2, spokeCount: 8, hasBumperGuards: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Active Hoist',
            values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', sheaveCount: 2, spokeCount: 6, hasBumperGuards: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Stripped Twin-Sheave Steel',
            values: { colorway: 'forged_steel', accentColor: '#FF9E2C', sheaveCount: 2, spokeCount: 4, hasBumperGuards: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['overhead_gantry_trolley', 'industrial_cable_winch', 'steel_cargo_spreader_bar', 'factory_chain_hoist'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'factory_orange', 'forged_steel'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sheaveCount = clampInt(options.sheaveCount, 1, 2, 1);
    const spokeCount = clampInt(options.spokeCount, 4, 8, 6);
    const hasBumperGuards = options.hasBumperGuards !== undefined ? Boolean(options.hasBumperGuards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, sheaveCount, spokeCount, hasBumperGuards, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        hazard_yellow: { housing: '#E6A817', stripeDark: '#232830', sheave: '#B8C4D0', hook: '#3A414A', hardware: '#D4A24C', rubber: '#262B33', glow: '#FF9E2C' },
        factory_orange: { housing: '#D95D24', stripeDark: '#1F242C', sheave: '#C2CCD6', hook: '#343B44', hardware: '#B8C4D0', rubber: '#22272F', glow: '#FF9E2C' },
        forged_steel: { housing: '#4B5563', stripeDark: '#1E232A', sheave: '#D4A24C', hook: '#2E343D', hardware: '#B8C4D0', rubber: '#252A32', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const sheaveThick = 0.088 * S;
    const sheaveGap = 0.036 * S;
    const innerSpanZ = sheaveCount === 2 ? (sheaveThick * 2 + sheaveGap + 0.044 * S) : (sheaveThick + 0.056 * S);

    const L = strictLayout({
        S,
        sheaveCount,
        spokeCount,
        hasBumperGuards,
        rSheave: 0.245 * S,
        sheaveThick,
        sheaveGap,
        innerHalfZ: innerSpanZ * 0.5,
        cheekThick: 0.046 * S,
        cheekW: 0.58 * S,
        cheekH: 0.72 * S,
        sheaveY: 1.30 * S,
        trunnionY: 0.90 * S,
        swivelY: 0.78 * S,
        cableTopY: 2.16 * S,
        rAxle: 0.056 * S,
        rCable: 0.024 * S,
        rCollar: 0.115 * S,
        rGauge: 0.082 * S
    });

    const matHousing = makeMat('mat_hook_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.42,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matSheave = makeMat('mat_hook_sheave', 'metal_hardware', {
        color: pal.sheave, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90,
        aoAxis: 'radial_z'
    });
    const matHook = makeMat('mat_hook_forged', 'metal_hardware', {
        color: pal.hook, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88,
        aoAxis: 'radial_y', weathering: roleProfile.weatheringPreset
    });
    const matHardware = makeMat('mat_hook_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCable = makeMat('mat_hook_cable', 'metal_hardware', {
        color: '#6B7582', roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82,
        microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_hook_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microKind: 'rubber'
    });
    const matBeacon = makeMat('mat_hook_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_hook_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.housing;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripeDark;
        const stripeW = 46;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + stripeW, h);
            ctx2d.lineTo(x + stripeW + h * 0.55, 0);
            ctx2d.lineTo(x + h * 0.55, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(w * 0.16, h * 0.24, w * 0.68, h * 0.52);
        ctx2d.strokeStyle = '#E8EEF4';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.16 + 4, h * 0.24 + 4, w * 0.68 - 8, h * 0.52 - 8);
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(sheaveCount === 2 ? 'MAX 50T' : 'MAX 25T', w * 0.5, h * 0.51, w * 0.60);
    }, { width: 512, height: 192, roughness: 0.48, metalness: 0.12 });

    const matGaugeDecal = makeCanvasDecal('mat_hook_tension_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141920';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 0.75, Math.PI * 1.65);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E5484D';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 1.65, Math.PI * 2.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TONS', w * 0.5, h * 0.76, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hook_housing) matByName.mat_hook_housing.color.set(p.housing);
        if (matByName.mat_hook_sheave) matByName.mat_hook_sheave.color.set(p.sheave);
        if (matByName.mat_hook_forged) matByName.mat_hook_forged.color.set(p.hook);
        if (matByName.mat_hook_hardware) matByName.mat_hook_hardware.color.set(p.hardware);
        if (matByName.mat_hook_rubber) matByName.mat_hook_rubber.color.set(p.rubber);
        if (matByName.mat_hook_beacon) {
            matByName.mat_hook_beacon.color.set(g);
            setDayEmissive(matByName.mat_hook_beacon, g, 0.28);
            setNightEmissive(matByName.mat_hook_beacon, g, 1.55);
        }
        if (matByName.mat_hook_tension_gauge) {
            setDayEmissive(matByName.mat_hook_tension_gauge, g, 0.22);
            setNightEmissive(matByName.mat_hook_tension_gauge, g, 1.25);
        }
    });

    // ---- 1. Primary Sheave Block Cheek Plates & Structural Spacers ----
    const cheekPts = [
        [-0.22 * S, 0.34 * S],
        [0.22 * S, 0.34 * S],
        [0.31 * S, 0.14 * S],
        [0.31 * S, -0.10 * S],
        [0.21 * S, -0.35 * S],
        [-0.21 * S, -0.35 * S],
        [-0.31 * S, -0.10 * S],
        [-0.31 * S, 0.14 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.012 * S, {
        axis: 'z', cornerRadius: 0.055 * S, cornerSegments: 3, bevelSegments: 2
    }));
    const cheekZ = L.innerHalfZ + L.cheekThick * 0.5;
    const frontCheek = markNamedPart(makeMesh('hook_cheek_front', cheekGeo, matHousing));
    frontCheek.position.set(0, L.sheaveY, cheekZ);
    const backCheek = markNamedPart(makeMesh('hook_cheek_back', cheekGeo, matHousing));
    backCheek.position.set(0, L.sheaveY, -cheekZ);
    animGroup.add(frontCheek, backCheek);
    cheekGeo.dispose();

    mountSurfaceDecal('hook_hazard_stencil_front', frontCheek, matHazardDecal, [0.34 * S, 0.125 * S], {
        face: '+z', offsetUV: [0, -0.20 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });
    mountSurfaceDecal('hook_hazard_stencil_back', backCheek, matHazardDecal, [0.34 * S, 0.125 * S], {
        face: '-z', offsetUV: [0, -0.20 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const spacerSpanZ = innerSpanZ + L.cheekThick * 0.6;
    const topBridge = markNamedPart(makeMesh('hook_top_bridge', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.08 * S, spacerSpanZ, 0.016 * S, 2, 2.5)), matHook));
    topBridge.position.set(0, L.sheaveY + 0.30 * S, 0);
    animGroup.add(topBridge);

    const trunnionBlock = markNamedPart(makeMesh('hook_trunnion_crosshead', bakeConvexEdgeHighlight(makeRoundedBox(0.40 * S, 0.14 * S, spacerSpanZ + 0.02 * S, 0.024 * S, 2, 2.5)), matHook));
    trunnionBlock.position.set(0, L.trunnionY, 0);
    animGroup.add(trunnionBlock);

    const sideSpacerGeo = makeRoundedBox(0.068 * S, 0.20 * S, spacerSpanZ, 0.014 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const spacer = makeMesh(`hook_side_spacer_${sx > 0 ? 'l' : 'r'}`, sideSpacerGeo, matHook);
        spacer.position.set(sx * 0.255 * S, L.sheaveY, 0);
        animGroup.add(spacer);
    }
    sideSpacerGeo.dispose();

    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.022 * S], [0.018 * S, 0.028 * S], [0, 0.028 * S]], 6);
    const boltCoords = [
        [-0.19 * S, L.sheaveY + 0.25 * S],
        [0.19 * S, L.sheaveY + 0.25 * S],
        [-0.23 * S, L.sheaveY - 0.06 * S],
        [0.23 * S, L.sheaveY - 0.06 * S]
    ];
    for (const sz of [-1, 1]) {
        const zBolt = sz * (L.innerHalfZ + L.cheekThick - 0.008 * S);
        for (const [idx, [bx, by]] of boltCoords.entries()) {
            const bolt = makeMesh(`hook_tie_bolt_${sz > 0 ? 'f' : 'b'}_${idx + 1}`, boltGeo, matHardware);
            bolt.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            bolt.position.set(bx, by, zBolt);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const axlePinGeo = makeLatheProfile([
        [0, -(L.innerHalfZ + L.cheekThick + 0.024 * S)],
        [L.rAxle, -(L.innerHalfZ + L.cheekThick + 0.024 * S)],
        [L.rAxle, (L.innerHalfZ + L.cheekThick + 0.024 * S)],
        [0, (L.innerHalfZ + L.cheekThick + 0.024 * S)]
    ], 14);
    axlePinGeo.rotateX(Math.PI * 0.5);
    const axlePin = markNamedPart(makeMesh('hook_sheave_axle_pin', axlePinGeo, matHardware));
    axlePin.position.set(0, L.sheaveY, 0);
    animGroup.add(axlePin);
    axlePinGeo.dispose();

    const keeperGeo = makeRoundedBox(0.145 * S, 0.145 * S, 0.024 * S, 0.020 * S, 2, 2.5);
    for (const sz of [-1, 1]) {
        const keeper = makeMesh(`hook_axle_keeper_${sz > 0 ? 'f' : 'b'}`, keeperGeo, matHook);
        keeper.position.set(0, L.sheaveY, sz * (L.innerHalfZ + L.cheekThick + 0.008 * S));
        animGroup.add(keeper);
    }
    keeperGeo.dispose();

    // ---- 2. Rotary Pulley Sheave Assembly (rotor_pivot) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.sheaveY, 0], {
        role: 'pulley_sheave',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const halfT = L.sheaveThick * 0.5;
    const sheaveProfile = [
        [L.rAxle * 0.85, -halfT],
        [L.rSheave, -halfT],
        [L.rSheave, -halfT * 0.62],
        [L.rSheave * 0.82, -halfT * 0.18],
        [L.rSheave * 0.82, halfT * 0.18],
        [L.rSheave, halfT * 0.62],
        [L.rSheave, halfT],
        [L.rAxle * 0.85, halfT]
    ];
    const sheaveGeo = makeLatheProfile(sheaveProfile, 24);
    sheaveGeo.rotateX(Math.PI * 0.5);
    const sheaveOffsets = sheaveCount === 2 ? [-(L.sheaveThick + L.sheaveGap) * 0.5, (L.sheaveThick + L.sheaveGap) * 0.5] : [0];
    const spokeGeo = makeRoundedBox(0.028 * S, L.rSheave * 0.68, L.sheaveThick * 0.58, 0.008 * S, 1, 2.5);

    for (const [sIdx, zOff] of sheaveOffsets.entries()) {
        const wheel = markNamedPart(makeMesh(`hook_sheave_wheel_${sIdx + 1}`, sheaveGeo, matSheave));
        wheel.position.set(0, 0, zOff);
        rotorPivot.add(wheel);

        for (let k = 0; k < L.spokeCount; k++) {
            const ang = (k / L.spokeCount) * Math.PI * 2;
            const rib = makeMesh(`hook_sheave_rib_${sIdx + 1}_${k + 1}`, spokeGeo, matSheave);
            rib.position.set(Math.cos(ang) * L.rSheave * 0.42, Math.sin(ang) * L.rSheave * 0.42, zOff);
            rib.rotation.z = ang - Math.PI * 0.5;
            rotorPivot.add(rib);
        }
    }
    sheaveGeo.dispose();
    spokeGeo.dispose();

    // ---- 3. Overhead Hoist Cables, Anti-Two-Block Bumper & Guide Collar ----
    const guideCollar = markNamedPart(makeMesh('hook_cable_guide_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.11 * S, innerSpanZ + 0.04 * S, 0.022 * S, 2, 2.5)), matHook));
    guideCollar.position.set(0, L.cableTopY - 0.08 * S, 0);
    animGroup.add(guideCollar);

    const rubberPad = makeMesh('hook_antitwoblock_pad', makeRoundedBox(0.35 * S, 0.065 * S, innerSpanZ + 0.07 * S, 0.018 * S, 2, 2.4), matRubber);
    rubberPad.position.set(0, L.cableTopY - 0.15 * S, 0);
    animGroup.add(rubberPad);

    const ferruleGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.08 * S], [0.028 * S, 0.10 * S], [0, 0.10 * S]], 10);
    for (const [sIdx, zOff] of sheaveOffsets.entries()) {
        for (const sx of [-1, 1]) {
            const cablePts = [
                [sx * (L.rSheave * 0.88), L.sheaveY + 0.04 * S, zOff],
                [sx * (L.rSheave * 0.82), L.sheaveY + 0.34 * S, zOff],
                [sx * (0.11 * S), L.cableTopY - 0.24 * S, zOff],
                [sx * (0.10 * S), L.cableTopY, zOff]
            ];
            const cableMesh = makeMesh(`hook_wire_rope_${sIdx + 1}_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(cablePts, L.rCable, 14, 8), matCable);
            animGroup.add(cableMesh);

            const ferrule = makeMesh(`hook_cable_ferrule_${sIdx + 1}_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matHardware);
            ferrule.position.set(sx * 0.10 * S, L.cableTopY - 0.06 * S, zOff);
            animGroup.add(ferrule);
        }
    }
    ferruleGeo.dispose();

    // ---- 4. Side Tension Load-Cell Dial (Circular Bezel + Clipped Decal) ----
    const gaugeHousingGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.055 * S], [L.rGauge * 0.96, 0.068 * S], [0, 0.068 * S]
    ], 16);
    gaugeHousingGeo.rotateZ(-Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('hook_tension_gauge_body', gaugeHousingGeo, matHook));
    gaugeHousing.position.set(0.275 * S, L.sheaveY, 0);
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    mountSurfaceDecal('hook_tension_gauge_face', gaugeHousing, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // ---- 5. Optional Bumper Guards, Side Grab Handles & Top Safety Beacon ----
    if (L.hasBumperGuards) {
        const fenderGeo = makeRoundedBox(0.085 * S, 0.24 * S, innerSpanZ + L.cheekThick * 2 + 0.04 * S, 0.026 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            const fender = markNamedPart(makeMesh(`hook_rubber_fender_${sx > 0 ? 'l' : 'r'}`, fenderGeo, matRubber));
            fender.position.set(sx * 0.305 * S, L.sheaveY - 0.16 * S, 0);
            animGroup.add(fender);
        }
        fenderGeo.dispose();

        const handlePts = [
            [-0.27 * S, L.sheaveY + 0.14 * S, 0],
            [-0.36 * S, L.sheaveY + 0.12 * S, 0],
            [-0.36 * S, L.sheaveY - 0.02 * S, 0],
            [-0.27 * S, L.sheaveY - 0.04 * S, 0]
        ];
        const handleMesh = markNamedPart(makeMesh('hook_grab_handle', makeTaperedTube(handlePts, 0.018 * S, 12, 8), matHardware));
        animGroup.add(handleMesh);

        const beaconBase = makeMesh('hook_beacon_base', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.048 * S, 0.036 * S], [0, 0.036 * S]], 12), matHook);
        beaconBase.position.set(0.18 * S, L.sheaveY + 0.33 * S, 0);
        const beaconDome = markNamedPart(makeMesh('hook_safety_beacon', new THREE.SphereGeometry(0.046 * S, 12, 8), matBeacon, false));
        beaconDome.position.set(0.18 * S, L.sheaveY + 0.39 * S, 0);
        animGroup.add(beaconBase, beaconDome);
    }

    // ---- 6. 360° Swivel Thrust Bearing, Forged J-Hook & Spring Safety Latch ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.swivelY, 0], {
        role: 'hook_swivel',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const collarGeo = makeLatheProfile([
        [0, -0.06 * S],
        [0.082 * S, -0.06 * S],
        [L.rCollar, -0.02 * S],
        [L.rCollar, 0.045 * S],
        [0.095 * S, 0.075 * S],
        [0, 0.075 * S]
    ], 16);
    const swivelCollar = markNamedPart(makeMesh('hook_swivel_collar', collarGeo, matHook));
    turretYawPivot.add(swivelCollar);
    collarGeo.dispose();

    const nutGeo = makeLatheProfile([[0, -0.105 * S], [0.072 * S, -0.105 * S], [0.072 * S, -0.055 * S], [0, -0.055 * S]], 6);
    turretYawPivot.add(makeMesh('hook_retention_nut', nutGeo, matHardware));
    nutGeo.dispose();

    const hookCurvePts = [
        [0.00 * S, 0.02 * S, 0],
        [0.00 * S, -0.11 * S, 0],
        [-0.04 * S, -0.22 * S, 0],
        [-0.14 * S, -0.34 * S, 0],
        [-0.15 * S, -0.50 * S, 0],
        [-0.03 * S, -0.62 * S, 0],
        [0.12 * S, -0.58 * S, 0],
        [0.21 * S, -0.46 * S, 0],
        [0.22 * S, -0.34 * S, 0],
        [0.18 * S, -0.29 * S, 0]
    ];
    const hookRadii = [
        0.052 * S, 0.052 * S, 0.060 * S, 0.070 * S, 0.076 * S,
        0.082 * S, 0.070 * S, 0.054 * S, 0.040 * S, 0.030 * S
    ];
    const hookMesh = markNamedPart(makeMesh('hook_forged_j_body', bakeConvexEdgeHighlight(makeTaperedTube(hookCurvePts, hookRadii, 28, 12, { aspect: 1.16, normalHint: [0, 0, 1] })), matHook));
    turretYawPivot.add(hookMesh);

    const tipBoss = makeMesh('hook_tip_boss', new THREE.SphereGeometry(0.034 * S, 10, 8), matHook);
    tipBoss.position.set(0.18 * S, -0.29 * S, 0);
    turretYawPivot.add(tipBoss);

    // Hinged Spring-Loaded Safety Latch across Hook Throat
    const latchAnchor = [0.02 * S, -0.14 * S, 0];
    const latchTarget = [0.16 * S, -0.30 * S, 0];
    const latchDx = latchTarget[0] - latchAnchor[0];
    const latchDy = latchTarget[1] - latchAnchor[1];
    const latchLen = Math.hypot(latchDx, latchDy);
    const latchRestAng = Math.atan2(latchDx, -latchDy);

    const latchPivot = markNamedPart(mountPivotAtLocal('latch_pivot', turretYawPivot, latchAnchor, {
        role: 'safety_latch',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-55, 0] }
    }));
    const latchPinGeo = makeLatheProfile([[0, -0.058 * S], [0.018 * S, -0.058 * S], [0.018 * S, 0.058 * S], [0, 0.058 * S]], 10);
    latchPinGeo.rotateX(Math.PI * 0.5);
    latchPivot.add(makeMesh('hook_latch_hinge_pin', latchPinGeo, matHardware));
    latchPinGeo.dispose();

    const latchOffset = makeOffsetGroup(latchPivot, 'latch_offset', { rot: [0, 0, latchRestAng] });
    const latchBody = markNamedPart(makeMesh('hook_safety_latch', makeRoundedBox(0.024 * S, latchLen, 0.056 * S, 0.008 * S, 2, 2.4), matHardware));
    latchBody.position.set(0, -latchLen * 0.5, 0);
    const latchThumbTab = makeMesh('hook_latch_thumb_tab', makeRoundedBox(0.038 * S, 0.032 * S, 0.064 * S, 0.007 * S, 1, 2.4), matHousing);
    latchThumbTab.position.set(0.016 * S, -latchLen * 0.78, 0);
    latchOffset.add(latchBody, latchThumbTab);

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [0, L.cableTopY, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.34 * S, L.sheaveY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', turretYawPivot, [0.01 * S, -0.50 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([frontCheek, backCheek, trunnionBlock], { name: 'col_hook_housing', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([guideCollar, rubberPad], { name: 'col_hook_cable_top', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([swivelCollar, hookMesh], { name: 'col_hook_swivel', type: 'capsule', axis: 'y', parentNode: turretYawPivot, layer: 'mechanism' });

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