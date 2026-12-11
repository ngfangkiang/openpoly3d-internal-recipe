// Asset: pneumatic_jackhammer | Pack: construction | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
export const meta = {
    id: 'pneumatic_jackhammer',
    name: 'Pneumatic Jackhammer',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'demolition_tool'],
    sceneTags: ['jackhammer', 'pneumatic', 'construction', 'breaker', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'construction_yellow', options: ['construction_yellow', 'hazard_orange', 'factory_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chiselStyle: { type: 'select', group: 'structure', default: 'moil_point', options: ['moil_point', 'flat_spade', 'asphalt_cutter'] },
        hasMuffler: { type: 'boolean', group: 'structure', default: true },
        hasAirHose: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Site Yellow Breaker', values: { colorway: 'construction_yellow', accentColor: '', chiselStyle: 'moil_point', hasMuffler: true, hasAirHose: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stripped Compact Rig', values: { colorway: 'factory_teal', accentColor: '', chiselStyle: 'moil_point', hasMuffler: false, hasAirHose: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Asphalt Cutter', values: { colorway: 'hazard_orange', accentColor: '', chiselStyle: 'asphalt_cutter', hasMuffler: true, hasAirHose: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Shift Active', values: { colorway: 'construction_yellow', accentColor: '#00E5FF', chiselStyle: 'flat_spade', hasMuffler: true, hasAirHose: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Barrel Spade', values: { colorway: 'hazard_orange', accentColor: '#FF9E2C', chiselStyle: 'flat_spade', hasMuffler: false, hasAirHose: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['portable_air_compressor', 'plate_compactor', 'concrete_mixer_drum', 'construction_barricade_light'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['construction_yellow', 'hazard_orange', 'factory_teal'], 'construction_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chiselStyle = pick(options.chiselStyle, ['moil_point', 'flat_spade', 'asphalt_cutter'], 'moil_point');
    const hasMuffler = options.hasMuffler !== undefined ? Boolean(options.hasMuffler) : true;
    const hasAirHose = options.hasAirHose !== undefined ? Boolean(options.hasAirHose) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, chiselStyle, hasMuffler, hasAirHose, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        construction_yellow: { paint: '#E6A817', cast: '#363C45', steel: '#B8C4D0', brass: '#D4A24C', rubber: '#23272E', hose: '#D94B2B', glow: '#FF9E2C' },
        hazard_orange: { paint: '#E25822', cast: '#313740', steel: '#C2CDD8', brass: '#D9A952', rubber: '#20242A', hose: '#E6A817', glow: '#00E5FF' },
        factory_teal: { paint: '#2A7B76', cast: '#383E48', steel: '#B4C0CC', brass: '#CFA049', rubber: '#22262C', hose: '#3C4652', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.construction_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        chiselLen: 0.34 * S,
        chuckBotY: 0.28 * S,
        chuckTopY: 0.44 * S,
        barrelBotY: 0.42 * S,
        barrelTopY: 0.74 * S,
        backheadBotY: 0.72 * S,
        backheadTopY: 0.88 * S,
        handleY: 0.94 * S,
        handleHalfSpan: 0.255 * S,
        rChisel: 0.022 * S,
        rChuck: 0.058 * S,
        rBarrel: 0.072 * S,
        rTieRod: 0.011 * S,
        tieRodX: 0.092 * S,
        rGrip: 0.026 * S,
        rRotor: 0.056 * S,
        rGauge: 0.044 * S,
        rHose: 0.021 * S,
        rotorY: 0.805 * S,
        rotorZ: 0.105 * S,
        inletY: 0.79 * S,
        inletX: 0.115 * S
    });

    const matPaint = makeMat('mat_jh_paint', 'primary_surface', {
        color: pal.paint, roughness: 0.36, metalness: 0.14, hdrClearcoat: 0.45,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matCast = makeMat('mat_jh_cast', 'secondary_trim', {
        color: pal.cast, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_jh_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_jh_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_jh_rotor', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRubber = makeMat('mat_jh_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matHose = makeMat('mat_jh_hose', 'cloth_accent', {
        color: pal.hose, roughness: 0.78, metalness: 0.03, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_jh_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
    });
    const matOil = makeMat('mat_jh_oil', 'emissive_core', {
        color: '#D98A1E', roughness: 0.16, metalness: 0.05,
        emissive: '#B86A08', emissiveIntensity: nightMode ? 0.35 : 0.08,
        dayEmissive: '#B86A08', dayEmissiveIntensity: 0.08, nightEmissive: '#D98A1E', nightEmissiveIntensity: 0.35
    });
    const matGlow = makeMat('mat_jh_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.construction_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_jh_paint) matByName.mat_jh_paint.color.set(p.paint);
        if (matByName.mat_jh_cast) matByName.mat_jh_cast.color.set(p.cast);
        if (matByName.mat_jh_steel) matByName.mat_jh_steel.color.set(p.steel);
        if (matByName.mat_jh_brass) matByName.mat_jh_brass.color.set(p.brass);
        if (matByName.mat_jh_rotor) matByName.mat_jh_rotor.color.set(p.brass);
        if (matByName.mat_jh_hose) matByName.mat_jh_hose.color.set(p.hose);
        if (matByName.mat_jh_beacon) {
            matByName.mat_jh_beacon.color.set(g);
            setDayEmissive(matByName.mat_jh_beacon, g, 0.28);
            setNightEmissive(matByName.mat_jh_beacon, g, 1.55);
        }
    });

    // 1. Reciprocating Chisel Assembly (prismatic_slide)
    const chiselPivot = markNamedPart(mountPivotAtLocal('chisel_piston_pivot', animGroup, [0, 0, 0], {
        role: 'chisel_stroke', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.045 * S, 0] }, slideAxis: [0, 1, 0]
    }));

    const shankGeo = makeLatheProfile([
        [0, 0.11 * S],
        [L.rChisel * 0.95, 0.11 * S],
        [L.rChisel, 0.24 * S],
        [L.rChisel * 1.48, 0.255 * S],
        [L.rChisel * 1.48, 0.282 * S],
        [L.rChisel * 1.05, 0.292 * S],
        [L.rChisel * 1.05, L.chiselLen],
        [0, L.chiselLen]
    ], 6);
    chiselPivot.add(markNamedPart(makeMesh('jh_chisel_shank', shankGeo, matSteel)));
    shankGeo.dispose();

    if (chiselStyle === 'moil_point') {
        const tipGeo = makeLatheProfile([
            [0, 0],
            [L.rChisel * 0.22, 0.015 * S],
            [L.rChisel * 0.96, 0.125 * S],
            [0, 0.125 * S]
        ], 6);
        chiselPivot.add(markNamedPart(makeMesh('jh_chisel_tip', tipGeo, matSteel)));
        tipGeo.dispose();
    } else if (chiselStyle === 'flat_spade') {
        const spadePts = [
            [-0.036 * S, 0], [0.036 * S, 0], [0.038 * S, 0.045 * S],
            [0.022 * S, 0.125 * S], [-0.022 * S, 0.125 * S], [-0.038 * S, 0.045 * S]
        ];
        const spadeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spadePts, 0.018 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 }));
        chiselPivot.add(markNamedPart(makeMesh('jh_chisel_tip', spadeGeo, matSteel)));
        spadeGeo.dispose();
    } else {
        const cutterPts = [
            [-0.064 * S, 0], [0.064 * S, 0], [0.068 * S, 0.055 * S],
            [0.032 * S, 0.125 * S], [-0.032 * S, 0.125 * S], [-0.068 * S, 0.055 * S]
        ];
        const cutterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cutterPts, 0.020 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 }));
        chiselPivot.add(markNamedPart(makeMesh('jh_chisel_tip', cutterGeo, matSteel)));
        cutterGeo.dispose();
        const ribGeo = makeRoundedBox(0.016 * S, 0.082 * S, 0.032 * S, 0.004 * S, 1, 2.5);
        const cutterRib = makeMesh('jh_cutter_spine', ribGeo, matCast);
        cutterRib.position.set(0, 0.075 * S, 0);
        chiselPivot.add(cutterRib);
        ribGeo.dispose();
    }

    // 2. Fronthead Chuck & Articulated Retainer Latch
    const chuckGeo = makeLatheProfile([
        [0, L.chuckBotY],
        [L.rChuck * 0.78, L.chuckBotY],
        [L.rChuck * 0.96, L.chuckBotY + 0.03 * S],
        [L.rChuck, L.chuckTopY - 0.025 * S],
        [L.rBarrel * 1.04, L.chuckTopY],
        [0, L.chuckTopY]
    ], 8);
    animGroup.add(markNamedPart(makeMesh('jh_fronthead_chuck', chuckGeo, matCast)));
    chuckGeo.dispose();

    const chuckFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.044 * S, 0.145 * S, 0.012 * S, 2, 2.5));
    const chuckFlange = makeMesh('jh_chuck_flange', chuckFlangeGeo, matCast);
    chuckFlange.position.set(0, L.chuckTopY - 0.012 * S, 0);
    animGroup.add(chuckFlange);
    chuckFlangeGeo.dispose();

    const latchPivot = markNamedPart(mountPivotAtLocal('latch_pivot', animGroup, [0, L.chuckBotY + 0.065 * S, L.rChuck * 0.92], {
        role: 'chisel_retainer_latch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 42] }
    }));
    const latchOff = makeOffsetGroup(latchPivot, 'latch_offset', { rot: [0.06, 0, 0] });
    const latchArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, 0.030 * S, 0.007 * S, 2, 2.5));
    const latchArm = makeMesh('jh_latch_arm', latchArmGeo, matSteel);
    latchArm.position.set(0, -0.024 * S, 0.012 * S);
    const latchPadGeo = makeRoundedBox(0.056 * S, 0.026 * S, 0.028 * S, 0.006 * S, 1, 2.4);
    const latchPad = makeMesh('jh_latch_bumper', latchPadGeo, matRubber);
    latchPad.position.set(0, -0.062 * S, 0.004 * S);
    latchOff.add(latchArm, latchPad);
    latchArmGeo.dispose();
    latchPadGeo.dispose();

    const latchPinGeo = makeLatheProfile([[0, -0.046 * S], [0.012 * S, -0.046 * S], [0.012 * S, 0.046 * S], [0, 0.046 * S]], 8);
    latchPinGeo.rotateZ(Math.PI * 0.5);
    const latchPin = makeMesh('jh_latch_pin', latchPinGeo, matBrass);
    latchPin.position.set(0, L.chuckBotY + 0.065 * S, L.rChuck * 0.92);
    animGroup.add(latchPin);
    latchPinGeo.dispose();

    // 3. Main Pneumatic Cylinder Barrel & Cooling Ribs
    const barrelGeo = makeLatheProfile([
        [0, L.barrelBotY],
        [L.rBarrel * 0.96, L.barrelBotY],
        [L.rBarrel, L.barrelBotY + 0.035 * S],
        [L.rBarrel * 1.04, L.barrelBotY + 0.14 * S],
        [L.rBarrel * 0.98, L.barrelTopY - 0.03 * S],
        [L.rBarrel * 1.08, L.barrelTopY],
        [0, L.barrelTopY]
    ], 14);
    const barrelMesh = markNamedPart(makeMesh('jh_cylinder_barrel', barrelGeo, matPaint));
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const ribGeo = makeLatheProfile([
        [0, -0.010 * S],
        [L.rBarrel * 1.13, -0.010 * S],
        [L.rBarrel * 1.15, 0],
        [L.rBarrel * 1.13, 0.010 * S],
        [0, 0.010 * S]
    ], 14);
    for (let i = 0; i < 4; i++) {
        const rib = makeMesh(`jh_barrel_rib_${i + 1}`, ribGeo, matCast);
        rib.position.set(0, L.barrelBotY + 0.055 * S + i * 0.064 * S, 0);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 4. Twin Vertical High-Tensile Tie-Rods + Spring Dampers + Hex Nuts
    const springGeo = makeLatheProfile([
        [0, -0.055 * S], [0.022 * S, -0.055 * S], [0.024 * S, -0.040 * S],
        [0.018 * S, -0.028 * S], [0.024 * S, -0.014 * S], [0.018 * S, 0],
        [0.024 * S, 0.014 * S], [0.018 * S, 0.028 * S], [0.024 * S, 0.042 * S],
        [0.022 * S, 0.055 * S], [0, 0.055 * S]
    ], 10);
    const nutGeo = makeLatheProfile([[0, -0.014 * S], [0.020 * S, -0.014 * S], [0.020 * S, 0.014 * S], [0, 0.014 * S]], 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rodX = sgn * L.tieRodX;
        animGroup.add(markNamedPart(makeStrutBetween(`jh_tie_rod_${tag}`, [rodX, L.chuckTopY - 0.015 * S, 0], [rodX, L.backheadTopY - 0.015 * S, 0], L.rTieRod, matSteel, { radialSeg: 8 })));
        const sp = makeMesh(`jh_tie_spring_${tag}`, springGeo, matBrass);
        sp.position.set(rodX, L.barrelBotY + 0.10 * S, 0);
        const nutBot = makeMesh(`jh_tie_nut_bot_${tag}`, nutGeo, matSteel);
        nutBot.position.set(rodX, L.chuckTopY - 0.036 * S, 0);
        const nutTop = makeMesh(`jh_tie_nut_top_${tag}`, nutGeo, matSteel);
        nutTop.position.set(rodX, L.backheadTopY + 0.004 * S, 0);
        animGroup.add(sp, nutBot, nutTop);
    }
    springGeo.dispose();
    nutGeo.dispose();

    // 5. Optional Acoustic Muffler Shroud + Louver Bay + Exhaust Deflector
    if (hasMuffler) {
        const mufGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.172 * S, 0.255 * S, 0.168 * S, 0.032 * S, 2, 2.45));
        const mufMesh = markNamedPart(makeMesh('jh_muffler_shroud', mufGeo, matCast));
        mufMesh.position.set(0, L.barrelBotY + 0.155 * S, 0);
        animGroup.add(mufMesh);
        mufGeo.dispose();

        const louverGeo = makeRecessedPanel(0.110 * S, 0.135 * S, 0.026 * S, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' });
        const louverFront = makeMesh('jh_muffler_vent_front', louverGeo, matRubber);
        louverFront.position.set(0, L.barrelBotY + 0.125 * S, 0.088 * S);
        const louverBack = makeMesh('jh_muffler_vent_back', louverGeo, matRubber);
        louverBack.rotation.y = Math.PI;
        louverBack.position.set(0, L.barrelBotY + 0.125 * S, -0.088 * S);
        animGroup.add(louverFront, louverBack);
        louverGeo.dispose();

        const strapGeo = makeRoundedBox(0.184 * S, 0.018 * S, 0.180 * S, 0.006 * S, 1, 2.6);
        for (const [idx, sy] of [L.barrelBotY + 0.068 * S, L.barrelBotY + 0.242 * S].entries()) {
            const strap = makeMesh(`jh_muffler_strap_${idx + 1}`, strapGeo, matSteel);
            strap.position.set(0, sy, 0);
            animGroup.add(strap);
        }
        strapGeo.dispose();

        const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.095 * S, 0.088 * S, 0.010 * S, 2, 2.5));
        const hood = makeMesh('jh_exhaust_deflector', hoodGeo, matPaint);
        hood.position.set(-0.092 * S, L.barrelBotY + 0.165 * S, -0.018 * S);
        animGroup.add(hood);
        hoodGeo.dispose();

        const matHazard = makeCanvasDecal('mat_jh_hazard_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#E6A817';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#1B1F26';
            for (let x = -h; x < w + h; x += 44) {
                ctx2d.beginPath();
                ctx2d.moveTo(x, h); ctx2d.lineTo(x + 22, h);
                ctx2d.lineTo(x + 22 + h * 0.55, 0); ctx2d.lineTo(x + h * 0.55, 0);
                ctx2d.closePath(); ctx2d.fill();
            }
            ctx2d.fillStyle = '#14171D';
            ctx2d.fillRect(14, h * 0.24, w - 28, h * 0.52);
            ctx2d.fillStyle = '#F5F7FA';
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('PB-90 AIR', w * 0.5, h * 0.5, w - 40);
        }, { width: 256, height: 96, transparent: false });
        mountSurfaceDecal('jh_muffler_stencil', mufMesh, matHazard, [0.128 * S, 0.048 * S], {
            face: '+z', offsetUV: [0, 0.072 * S], surfaceOffset: 0.005 * S, parent: animGroup
        });
    }

    // 6. Backhead Valve Chest, Circular Pressure Gauge & Rotary Air Regulator
    const backheadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.228 * S, 0.162 * S, 0.165 * S, 0.026 * S, 2, 2.5));
    const backhead = markNamedPart(makeMesh('jh_backhead_chest', backheadGeo, matPaint));
    backhead.position.set(0, L.backheadBotY + 0.08 * S, 0);
    animGroup.add(backhead);
    backheadGeo.dispose();

    const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.036 * S, 0.128 * S, 0.012 * S, 2, 2.5));
    const crownCap = makeMesh('jh_backhead_crown', crownCapGeo, matCast);
    crownCap.position.set(0, L.backheadTopY + 0.008 * S, 0);
    animGroup.add(crownCap);
    crownCapGeo.dispose();

    // Rear service plate & cooling fins (back_34 detail)
    const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.105 * S, 0.022 * S, 0.006 * S, 2, 2.5));
    const rearPlate = makeMesh('jh_rear_service_plate', rearPlateGeo, matCast);
    rearPlate.position.set(0, L.backheadBotY + 0.08 * S, -0.086 * S);
    animGroup.add(rearPlate);
    rearPlateGeo.dispose();

    const rearFinGeo = makeRoundedBox(0.115 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const rFin = makeMesh(`jh_rear_fin_${f + 1}`, rearFinGeo, matSteel);
        rFin.position.set(0, L.backheadBotY + 0.052 * S + f * 0.028 * S, -0.098 * S);
        animGroup.add(rFin);
    }
    rearFinGeo.dispose();

    // Rotary Air Regulator Valve Wheel (rotary_mechanism baseline lock)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, L.rotorZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(8, L.rRotor, L.rRotor * 0.74, 0.48), 0.026 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
    rotorPivot.add(markNamedPart(makeMesh('jh_regulator_wheel', cogGeo, matRotor)));
    cogGeo.dispose();
    const rotorHubGeo = makeLatheProfile([[0, -0.022 * S], [0.022 * S, -0.022 * S], [0.022 * S, 0.022 * S], [0, 0.022 * S]], 10);
    rotorHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('jh_regulator_hub', rotorHubGeo, matCast));
    rotorHubGeo.dispose();

    // Circular Pressure Gauge Dial on Top-Front Boss
    const gaugeBezelGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 0.72, 0], [L.rGauge * 1.04, 0.016 * S],
        [L.rGauge * 1.04, 0.036 * S], [L.rGauge * 0.96, 0.040 * S], [0, 0.040 * S]
    ], 16);
    gaugeBezelGeo.rotateX(Math.PI * 0.5);
    const gaugeBezel = markNamedPart(makeMesh('jh_gauge_bezel', gaugeBezelGeo, matBrass));
    gaugeBezel.position.set(-0.072 * S, L.backheadTopY - 0.022 * S, 0.072 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const matGauge = makeCanvasDecal('mat_jh_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F6F4EC';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E242D';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#D93B3B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.35, -0.55, 0.45); ctx2d.stroke();
        ctx2d.strokeStyle = '#1B2028';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.75, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#1B2028';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('90 PSI', w * 0.5, h * 0.76, w * 0.65);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.14, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('jh_gauge_dial', gaugeBezel, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const gaugeGlassGeo = new THREE.CylinderGeometry(L.rGauge * 0.88, L.rGauge * 0.88, 0.006 * S, 16);
    gaugeGlassGeo.rotateX(Math.PI * 0.5);
    const gaugeGlass = makeMesh('jh_gauge_glass', gaugeGlassGeo, matGlass, false);
    gaugeGlass.position.set(-0.072 * S, L.backheadTopY - 0.022 * S, 0.118 * S);
    animGroup.add(gaugeGlass);
    gaugeGlassGeo.dispose();

    // Pressure Status Beacon (localized emissive <= 10%)
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.022 * S, 0.018 * S], [0.016 * S, 0.024 * S], [0, 0.024 * S]], 10);
    const beaconBase = makeMesh('jh_beacon_base', beaconBaseGeo, matCast);
    beaconBase.position.set(0.068 * S, L.backheadTopY + 0.022 * S, 0.032 * S);
    const beaconDome = makeMesh('jh_status_beacon', new THREE.SphereGeometry(0.017 * S, 10, 8), matGlow, false);
    beaconDome.position.set(0.068 * S, L.backheadTopY + 0.052 * S, 0.032 * S);
    animGroup.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    // 7. Ergonomic Anti-Vibration T-Handle & Articulated Throttle Trigger
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        animGroup.add(makeStrutBetween(`jh_handle_neck_${tag}`, [sgn * 0.064 * S, L.backheadTopY + 0.008 * S, 0], [sgn * 0.082 * S, L.handleY, 0], 0.020 * S, matRubber, { radialSeg: 10 }));
    }

    const barGeo = makeLatheProfile([
        [0, -L.handleHalfSpan], [0.018 * S, -L.handleHalfSpan],
        [0.021 * S, -0.095 * S], [0.024 * S, 0],
        [0.021 * S, 0.095 * S], [0.018 * S, L.handleHalfSpan], [0, L.handleHalfSpan]
    ], 12);
    barGeo.rotateZ(Math.PI * 0.5);
    const handleBar = markNamedPart(makeMesh('jh_t_handle_bar', barGeo, matPaint));
    handleBar.position.set(0, L.handleY, 0);
    animGroup.add(handleBar);
    barGeo.dispose();

    const gripGeo = makeLatheProfile([
        [0, 0], [L.rGrip * 1.06, 0], [L.rGrip * 1.12, 0.016 * S],
        [L.rGrip * 0.96, 0.034 * S], [L.rGrip * 1.04, 0.072 * S],
        [L.rGrip * 0.96, 0.115 * S], [L.rGrip * 1.08, 0.136 * S],
        [L.rGrip * 0.94, 0.148 * S], [0, 0.148 * S]
    ], 12);
    const capGeo = makeLatheProfile([[0, 0], [L.rGrip * 0.92, 0], [L.rGrip * 0.78, 0.016 * S], [0, 0.016 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grip = markNamedPart(makeMesh(`jh_grip_${tag}`, gripGeo, matRubber));
        grip.rotation.z = -sgn * Math.PI * 0.5;
        grip.position.set(sgn * 0.105 * S, L.handleY, 0);
        const cap = makeMesh(`jh_grip_cap_${tag}`, capGeo, matSteel);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * 0.252 * S, L.handleY, 0);
        animGroup.add(grip, cap);
    }
    gripGeo.dispose();
    capGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [-0.115 * S, L.handleY - 0.022 * S, 0], {
        role: 'throttle_trigger', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-18, 0] }
    }));
    const trigOff = makeOffsetGroup(triggerPivot, 'trigger_offset', { rot: [0, 0, -0.08] });
    const trigGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.016 * S, 0.024 * S, 0.004 * S, 2, 2.5));
    const trigMesh = makeMesh('jh_trigger_lever', trigGeo, matBrass);
    trigMesh.position.set(-0.056 * S, -0.014 * S, 0);
    trigOff.add(trigMesh);
    trigGeo.dispose();

    const guardPts = [[-0.105 * S, L.handleY - 0.012 * S, 0], [-0.125 * S, L.handleY - 0.058 * S, 0], [-0.215 * S, L.handleY - 0.056 * S, 0], [-0.242 * S, L.handleY - 0.012 * S, 0]];
    animGroup.add(makeMesh('jh_trigger_guard', makeTaperedTube(guardPts, 0.008 * S, 12, 8), matCast));

    // 8. Side Pneumatic Inlet Manifold, Inline Oiler & Auxiliary Exhaust Port
    const inletGeo = makeLatheProfile([
        [0, 0], [0.030 * S, 0], [0.030 * S, 0.022 * S],
        [0.022 * S, 0.022 * S], [0.022 * S, 0.068 * S],
        [0.028 * S, 0.072 * S], [0.028 * S, 0.095 * S], [0, 0.095 * S]
    ], 12);
    const inletMesh = markNamedPart(makeMesh('jh_air_inlet_coupler', inletGeo, matBrass));
    inletMesh.rotation.z = -Math.PI * 0.5;
    inletMesh.position.set(L.inletX - 0.010 * S, L.inletY, 0);
    animGroup.add(inletMesh);
    inletGeo.dispose();

    const exhaustGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.020 * S], [0.019 * S, 0.020 * S], [0.019 * S, 0.058 * S], [0, 0.058 * S]], 10);
    const exhaustMesh = markNamedPart(makeMesh('jh_aux_port_fitting', exhaustGeo, matBrass));
    exhaustMesh.rotation.z = Math.PI * 0.5;
    exhaustMesh.position.set(-L.inletX + 0.010 * S, L.inletY, 0);
    animGroup.add(exhaustMesh);
    exhaustGeo.dispose();

    // 9. Optional Pneumatic Whip Hose + Inline Lubricator Sight Dome (Hero Asymmetry)
    if (hasAirHose) {
        const oilerGlassGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.058 * S, 12);
        const oilerGlass = makeMesh('jh_oiler_sight_glass', oilerGlassGeo, matGlass, false);
        oilerGlass.position.set(L.inletX + 0.072 * S, L.inletY - 0.042 * S, 0);
        const oilerCoreGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.042 * S, 10);
        const oilerCore = makeMesh('jh_oiler_fluid_core', oilerCoreGeo, matOil, false);
        oilerCore.position.set(L.inletX + 0.072 * S, L.inletY - 0.046 * S, 0);
        const oilerCapGeo = makeLatheProfile([[0, 0], [0.029 * S, 0], [0.029 * S, 0.018 * S], [0, 0.018 * S]], 12);
        const oilerTop = makeMesh('jh_oiler_cap_top', oilerCapGeo, matBrass);
        oilerTop.position.set(L.inletX + 0.072 * S, L.inletY - 0.014 * S, 0);
        const oilerBot = makeMesh('jh_oiler_cap_bot', oilerCapGeo, matBrass);
        oilerBot.position.set(L.inletX + 0.072 * S, L.inletY - 0.084 * S, 0);
        animGroup.add(oilerGlass, oilerCore, oilerTop, oilerBot);
        oilerGlassGeo.dispose();
        oilerCoreGeo.dispose();
        oilerCapGeo.dispose();

        const hosePts = [
            [L.inletX + 0.072 * S, L.inletY - 0.078 * S, 0],
            [L.inletX + 0.125 * S, 0.56 * S, -0.02 * S],
            [L.inletX + 0.165 * S, 0.30 * S, -0.06 * S],
            [L.inletX + 0.155 * S, 0.08 * S, -0.09 * S],
            [L.inletX + 0.105 * S, 0.024 * S, -0.14 * S],
            [L.inletX - 0.010 * S, 0.024 * S, -0.15 * S],
            [L.inletX - 0.095 * S, 0.024 * S, -0.08 * S]
        ];
        const hoseGeo = makeTaperedTube(hosePts, L.rHose, 24, 10);
        animGroup.add(markNamedPart(makeMesh('jh_pneumatic_whip_hose', hoseGeo, matHose)));
        hoseGeo.dispose();

        const clawGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.026 * S], [0.036 * S, 0.036 * S], [0.036 * S, 0.052 * S], [0, 0.052 * S]], 10);
        const clawEnd = makeMesh('jh_hose_claw_coupler', clawGeo, matBrass);
        clawEnd.rotation.z = Math.PI * 0.5;
        clawEnd.rotation.y = 0.65;
        clawEnd.position.set(L.inletX - 0.092 * S, 0.028 * S, -0.078 * S);
        animGroup.add(clawEnd);
        clawGeo.dispose();
    }

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.inletX + 0.085 * S, L.inletY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-L.inletX - 0.048 * S, L.inletY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('chisel_tip', chiselPivot, [0, 0, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_impact'] });

    addAutoCollider([barrelMesh, backhead, handleBar], { name: 'col_jackhammer_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(chiselPivot, { name: 'col_jackhammer_chisel', type: 'capsule', parentNode: chiselPivot, axis: 'y', layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}