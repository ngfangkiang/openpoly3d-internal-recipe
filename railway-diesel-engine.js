// Asset: railway_diesel_engine | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized-hero hood-unit diesel-electric locomotive with twin 2-axle bogies, flanged steel wheels,
// openable cab doors, engineer control stand, recessed side louvers, rotary roof radiator fans, and optional snowplow.

export const meta = {
    id: 'railway_diesel_engine',
    name: 'Railway Diesel Engine',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'railway_locomotive'],
    sceneTags: ['vehicle', 'train', 'locomotive', 'diesel', 'railway', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_crimson', options: ['heritage_crimson', 'freight_amber', 'express_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        engineLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.6, max: 7.2, step: 0.4 },
        hasSnowplow: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heritage Freight', values: { colorway: 'heritage_crimson', accentColor: '', engineLength: 6.4, hasSnowplow: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Switcher', values: { colorway: 'freight_amber', accentColor: '', engineLength: 5.6, hasSnowplow: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Heavy Hauler', values: { colorway: 'express_cobalt', accentColor: '', engineLength: 7.2, hasSnowplow: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Express', values: { colorway: 'express_cobalt', accentColor: '#00E5FF', engineLength: 6.4, hasSnowplow: false, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Depot Open Cab', values: { colorway: 'freight_amber', accentColor: '#FF9E2C', engineLength: 6.8, hasSnowplow: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['railway_cargo_flatcar', 'railway_steel_track_straight', 'railway_signal_gantry', 'railway_depot_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_crimson', 'freight_amber', 'express_cobalt'], 'heritage_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const engineLength = clamp(options.engineLength, 5.6, 7.2, 6.4);
    const hasSnowplow = options.hasSnowplow !== undefined ? Boolean(options.hasSnowplow) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, engineLength, hasSnowplow, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_crimson: { body: '#B8333E', stripe: '#F2C14E', trim: '#282D36', steel: '#B6C2CE', brass: '#D4A24C', light: '#FFBE55', code: 'RD-402' },
        freight_amber: { body: '#D9822B', stripe: '#22262E', trim: '#252A32', steel: '#AEB8C4', brass: '#D8AA52', light: '#FFE082', code: 'FR-815' },
        express_cobalt: { body: '#2659A8', stripe: '#EEF5FB', trim: '#1F242D', steel: '#C2CDD8', brass: '#D4A24C', light: '#00E5FF', code: 'EX-901' }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_crimson;
    const lightHex = resolveHex(accentColor, pal.light);

    const len = engineLength * S;
    const halfL = len * 0.5;
    const cabFrontZ = halfL - 1.38 * S;
    const cabRearZ = cabFrontZ - 1.48 * S;

    const L = strictLayout({
        S,
        length: len,
        halfL,
        width: 2.16 * S,
        halfW: 1.08 * S,
        rWheel: 0.42 * S,
        wheelW: 0.16 * S,
        railHalfGauge: 0.72 * S,
        frontBogieZ: len * 0.275,
        rearBogieZ: -len * 0.275,
        bogieAxleHalf: 0.56 * S,
        deckBotY: 0.96 * S,
        deckTopY: 1.18 * S,
        cabW: 1.98 * S,
        cabHalfW: 0.99 * S,
        cabFrontZ,
        cabRearZ,
        doorFrontZ: cabFrontZ - 0.14 * S,
        doorRearZ: cabRearZ + 0.18 * S,
        beltlineY: 2.10 * S,
        roofY: 2.92 * S,
        noseFrontZ: halfL - 0.46 * S,
        noseTopY: 2.10 * S,
        hoodW: 1.48 * S,
        hoodHalfW: 0.74 * S,
        hoodRearZ: -halfL + 0.46 * S,
        hoodTopY: 2.74 * S,
        fuelTankLen: Math.max(1.2 * S, len * 0.24),
        rFan: 0.34 * S,
        hasSnowplow
    });

    const matBody = makeMat('mat_loco_body', 'primary_surface', { color: pal.body, roughness: 0.28, metalness: 0.18, hdrClearcoat: 0.65, microKind: 'panel_lines' });
    const matStripe = makeMat('mat_loco_stripe', 'cloth_accent', { color: pal.stripe, roughness: 0.42, metalness: 0.08 });
    const matTrim = makeMat('mat_loco_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.14, microKind: 'metal' });
    const matRubber = makeMat('mat_loco_rubber', 'secondary_trim', { color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matSteel = makeMat('mat_loco_steel', 'metal_hardware', { color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88 });
    const matWheel = makeMat('mat_loco_wheel', 'metal_hardware', { color: '#6E7884', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matBrass = makeMat('mat_loco_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matGlass = makeMat('mat_loco_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_loco_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_loco_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matLiveryDecal = makeCanvasDecal('mat_loco_livery_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, h * 0.62, w - 32, h * 0.16);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(16, h * 0.54, w - 32, h * 0.05);
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#FFF6E5';
        ctx.fillText(pal.code, w * 0.5, h * 0.34, w - 48);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.08 });

    const matNumberDecal = makeCanvasDecal('mat_loco_number_decal', (ctx, w, h) => {
        ctx.fillStyle = '#181C22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.font = 'bold 116px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#FFF6E5';
        ctx.fillText(pal.code, w * 0.5, h * 0.52, w - 40);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.28, metalness: 0.05,
        dayEmissive: '#FFE8B6', dayEmissiveIntensity: 0.12, nightEmissive: lightHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_loco_gauge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#14181F';
        ctx.fillRect(0, 0, w, h);
        const centers = [w * 0.24, w * 0.5, w * 0.76];
        for (const cx of centers) {
            ctx.beginPath();
            ctx.arc(cx, h * 0.52, h * 0.32, 0, Math.PI * 2);
            ctx.fillStyle = '#0D1117';
            ctx.fill();
            ctx.lineWidth = 6;
            ctx.strokeStyle = '#68D8FF';
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(cx, h * 0.52);
            ctx.lineTo(cx + h * 0.18, h * 0.34);
            ctx.strokeStyle = '#FF9E2C';
            ctx.lineWidth = 5;
            ctx.stroke();
        }
        ctx.font = 'bold 26px monospace';
        ctx.fillStyle = '#B8E8FF';
        ctx.textAlign = 'center';
        ctx.fillText('PRESSURE   RPM   AMPS', w * 0.5, h * 0.15, w - 24);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.20, metalness: 0.05,
        dayEmissive: '#68D8FF', dayEmissiveIntensity: 0.2, nightEmissive: '#68D8FF', nightEmissiveIntensity: 0.9
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_crimson;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_loco_body) matByName.mat_loco_body.color.set(p.body);
        if (matByName.mat_loco_stripe) matByName.mat_loco_stripe.color.set(p.stripe);
        if (matByName.mat_loco_trim) matByName.mat_loco_trim.color.set(p.trim);
        if (matByName.mat_loco_steel) matByName.mat_loco_steel.color.set(p.steel);
        if (matByName.mat_loco_headlight) {
            matByName.mat_loco_headlight.color.set(lx);
            setDayEmissive(matByName.mat_loco_headlight, lx, 0.35);
            setNightEmissive(matByName.mat_loco_headlight, lx, 1.55);
        }
        if (matByName.mat_loco_number_decal) {
            setNightEmissive(matByName.mat_loco_number_decal, lx, 0.85);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-3, 3], z: [-4, 4] }
    }));

    // 1. Heavy Underframe Sill Deck, Safety Sill Stripes & End Pilot Beams
    const deckH = L.deckTopY - L.deckBotY;
    const deckFrame = markNamedPart(makeMesh('loco_deck_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.width, deckH, L.length, 0.024 * S, 2, 2.5)), matTrim));
    deckFrame.position.set(0, L.deckBotY + deckH * 0.5, 0);
    chassisPivot.add(deckFrame);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sillStripe = makeMesh(`sill_stripe_${tag}`, makeRoundedBox(0.024 * S, 0.072 * S, L.length - 0.14 * S, 0.008 * S, 1, 2.6), matStripe);
        sillStripe.position.set(sgn * (L.halfW + 0.008 * S), L.deckBotY + deckH * 0.5, 0);
        chassisPivot.add(sillStripe);
    }

    for (const [endTag, endSgn] of [['f', 1], ['r', -1]]) {
        const beam = makeMesh(`end_pilot_beam_${endTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.04 * S, deckH + 0.16 * S, 0.14 * S, 0.018 * S, 2, 2.6)), matTrim);
        beam.position.set(0, L.deckBotY + deckH * 0.5 - 0.07 * S, endSgn * (L.halfL + 0.02 * S));
        const stripe = makeMesh(`end_hazard_strip_${endTag}`, makeRoundedBox(L.width - 0.12 * S, 0.09 * S, 0.024 * S, 0.006 * S, 1, 2.6), matStripe);
        stripe.position.set(0, L.deckBotY + 0.06 * S, endSgn * (L.halfL + 0.092 * S));
        chassisPivot.add(beam, stripe);

        // Knuckle Coupler Pocket & Jaw
        const couplerMount = makeMesh(`coupler_pocket_${endTag}`, makeRoundedBox(0.28 * S, 0.22 * S, 0.20 * S, 0.016 * S, 2, 2.5), matTrim);
        couplerMount.position.set(0, L.deckBotY - 0.12 * S, endSgn * (L.halfL + 0.10 * S));
        const couplerHead = makeMesh(`coupler_knuckle_${endTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.20 * S, 0.18 * S, 0.028 * S, 2, 2.3)), matBrass);
        couplerHead.position.set(0, L.deckBotY - 0.12 * S, endSgn * (L.halfL + 0.24 * S));
        chassisPivot.add(couplerMount, couplerHead);

        // Twin Hanging Air Brake Hoses
        for (const hSgn of [-1, 1]) {
            const hosePts = [
                [hSgn * 0.24 * S, L.deckBotY - 0.06 * S, endSgn * (L.halfL + 0.06 * S)],
                [hSgn * 0.28 * S, L.deckBotY - 0.26 * S, endSgn * (L.halfL + 0.16 * S)],
                [hSgn * 0.22 * S, L.deckBotY - 0.42 * S, endSgn * (L.halfL + 0.12 * S)]
            ];
            const hoseGeo = makeTaperedTube(hosePts, [0.022 * S, 0.020 * S, 0.024 * S], 8, 6);
            chassisPivot.add(makeMesh(`brake_hose_${endTag}_${hSgn > 0 ? 'l' : 'r'}`, hoseGeo, matRubber));
            hoseGeo.dispose();
        }

        // Corner Boarding Step Ladders
        for (const sSgn of [-1, 1]) {
            const stepX = sSgn * (L.halfW - 0.12 * S);
            const stepZ = endSgn * (L.halfL - 0.16 * S);
            for (const railOff of [-0.14 * S, 0.14 * S]) {
                makeStrutBetween(`step_rail_${endTag}_${sSgn > 0 ? 'l' : 'r'}_${railOff > 0 ? 'a' : 'b'}`,
                    [stepX, L.deckBotY + 0.04 * S, stepZ + railOff],
                    [stepX, 0.30 * S, stepZ + railOff], 0.018 * S, matTrim, { parent: chassisPivot });
            }
            for (const sy of [0.36 * S, 0.64 * S]) {
                const tread = makeMesh(`step_tread_${endTag}_${sSgn > 0 ? 'l' : 'r'}_${Math.round(sy * 10)}`, makeRoundedBox(0.18 * S, 0.028 * S, 0.30 * S, 0.006 * S, 1, 2.6), matSteel);
                tread.position.set(stepX, sy, stepZ);
                chassisPivot.add(tread);
            }
        }
    }

    // Optional Front V-Snowplow vs. Industrial Twin Buffers (Structure Knob)
    if (L.hasSnowplow) {
        const plowPts = [
            [0, 0.44 * S],
            [L.halfW * 0.94, 0.02 * S],
            [L.halfW * 0.84, -0.06 * S],
            [0, 0.26 * S],
            [-L.halfW * 0.84, -0.06 * S],
            [-L.halfW * 0.94, 0.02 * S]
        ];
        const plowGeo = makeBeveledExtrude(plowPts, 0.56 * S, 0.018 * S, { axis: 'y', cornerRadius: 0.02 * S });
        const plowMesh = markNamedPart(makeMesh('front_snowplow', bakeConvexEdgeHighlight(plowGeo), matTrim));
        plowMesh.position.set(0, 0.38 * S, L.halfL + 0.02 * S);
        plowGeo.dispose();

        const plowTrim = makeMesh('snowplow_edge_stripe', makeRoundedBox(L.width * 0.78, 0.08 * S, 0.04 * S, 0.008 * S, 1, 2.5), matStripe);
        plowTrim.position.set(0, 0.22 * S, L.halfL + 0.30 * S);
        chassisPivot.add(plowMesh, plowTrim);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`snowplow_brace_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.48 * S, L.deckBotY + 0.02 * S, L.halfL - 0.10 * S],
                [sgn * 0.54 * S, 0.42 * S, L.halfL + 0.20 * S], 0.032 * S, matTrim, { parent: chassisPivot });
        }
    } else {
        const bufGeo = makeLatheProfile([
            [0, 0], [0.09 * S, 0], [0.09 * S, 0.14 * S], [0.065 * S, 0.16 * S],
            [0.065 * S, 0.24 * S], [0.16 * S, 0.26 * S], [0.16 * S, 0.30 * S], [0, 0.31 * S]
        ], 12);
        bufGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const buf = makeMesh(`front_buffer_${sgn > 0 ? 'l' : 'r'}`, bufGeo, matSteel);
            buf.position.set(sgn * 0.68 * S, L.deckBotY - 0.08 * S, L.halfL + 0.04 * S);
            chassisPivot.add(buf);
        }
        bufGeo.dispose();
    }

    // 2. Belly Diesel Fuel Tank & Twin Compressed-Air Reservoirs
    const tankH = 0.62 * S;
    const fuelTank = markNamedPart(makeMesh('belly_fuel_tank', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.72, tankH, L.fuelTankLen, 0.06 * S, 2, 2.4)), matTrim));
    fuelTank.position.set(0, L.deckBotY - tankH * 0.5 + 0.06 * S, 0);
    chassisPivot.add(fuelTank);

    const airTankGeo = makeLatheProfile([
        [0, -L.fuelTankLen * 0.42], [0.11 * S, -L.fuelTankLen * 0.38], [0.12 * S, -L.fuelTankLen * 0.32],
        [0.12 * S, L.fuelTankLen * 0.32], [0.11 * S, L.fuelTankLen * 0.38], [0, L.fuelTankLen * 0.42]
    ], 10);
    airTankGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const airTank = makeMesh(`air_reservoir_${sgn > 0 ? 'l' : 'r'}`, airTankGeo, matSteel);
        airTank.position.set(sgn * (L.halfW - 0.22 * S), L.deckBotY - 0.14 * S, 0);
        chassisPivot.add(airTank);
    }
    airTankGeo.dispose();

    // 3. Front Short Nose, Recessed Twin Headlamps & Numberboard
    const noseLen = L.noseFrontZ - L.cabFrontZ;
    const noseH = L.noseTopY - L.deckTopY;
    const shortNose = markNamedPart(makeMesh('front_short_nose', bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, noseH + 0.06 * S, noseLen + 0.08 * S, 0.06 * S, 2, 2.4, 0.94)), matBody));
    shortNose.position.set(0, L.deckTopY + noseH * 0.5 - 0.03 * S, L.cabFrontZ + noseLen * 0.5);
    chassisPivot.add(shortNose);

    const noseStripe = makeMesh('nose_stripe_wrap', makeRoundedBox(L.hoodW + 0.028 * S, 0.16 * S, noseLen + 0.02 * S, 0.02 * S, 1, 2.5), matStripe);
    noseStripe.position.set(0, L.deckTopY + 0.34 * S, L.cabFrontZ + noseLen * 0.5 + 0.02 * S);
    chassisPivot.add(noseStripe);

    const hlBezel = makeMesh('front_headlight_bezel', makeRecessedPanel(0.64 * S, 0.24 * S, 0.09 * S, 0.026 * S, 0.045 * S, 0.008 * S), matTrim);
    hlBezel.position.set(0, L.noseTopY - 0.24 * S, L.noseFrontZ + 0.03 * S);
    chassisPivot.add(hlBezel);

    for (const sgn of [-1, 1]) {
        const hlLens = makeMesh(`headlight_lens_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.22 * S, 0.14 * S, 0.03 * S, 0.02 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.15 * S, L.noseTopY - 0.24 * S, L.noseFrontZ + 0.068 * S);
        chassisPivot.add(hlLens);
    }

    const noseGrille = makeMesh('nose_front_grille', makeRecessedPanel(0.72 * S, 0.32 * S, 0.07 * S, 0.024 * S, 0.035 * S, 0.008 * S), matTrim);
    noseGrille.position.set(0, L.deckTopY + 0.26 * S, L.noseFrontZ + 0.028 * S);
    chassisPivot.add(noseGrille);

    // 4. Engineer's Cab: Lower Cab Tub, Greenhouse, Articulated Doors, Mirrors & Control Stand
    const cabLowerH = L.beltlineY - L.deckTopY;
    const cabFrontWall = makeMesh('cab_lower_front_wall', makeRoundedBox(L.cabW, cabLowerH + 0.04 * S, 0.18 * S, 0.024 * S, 2, 2.5), matBody);
    cabFrontWall.position.set(0, L.deckTopY + cabLowerH * 0.5 - 0.02 * S, L.cabFrontZ - 0.06 * S);
    const cabRearWall = makeMesh('cab_lower_rear_wall', makeRoundedBox(L.cabW, cabLowerH + 0.04 * S, 0.20 * S, 0.024 * S, 2, 2.5), matBody);
    cabRearWall.position.set(0, L.deckTopY + cabLowerH * 0.5 - 0.02 * S, L.cabRearZ + 0.08 * S);
    const cabFloor = makeMesh('cab_interior_floor', makeRoundedBox(L.cabW - 0.14 * S, 0.06 * S, L.cabFrontZ - L.cabRearZ - 0.10 * S, 0.01 * S, 1, 2.6), matRubber);
    cabFloor.position.set(0, L.deckTopY + 0.03 * S, (L.cabFrontZ + L.cabRearZ) * 0.5);
    chassisPivot.add(cabFrontWall, cabRearWall, cabFloor);

    const gh = buildVehicleGreenhouse('loco_cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.cabHalfW, roofHalfW: L.cabHalfW * 0.88,
        frontBotZ: L.cabFrontZ, frontTopZ: L.cabFrontZ - 0.14 * S,
        rearBotZ: L.cabRearZ, rearTopZ: L.cabRearZ + 0.08 * S,
        roofThick: 0.11 * S, pillarRadius: 0.048 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.deckTopY + 0.04 * S, beltlineY: L.beltlineY,
            bodyHalfW: L.cabHalfW, openAmount, maxOpenDeg: 72
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    // Cab Interior: Engineer Control Stand, Throttle Lever, Gauge Cluster & Twin Crew Seats
    const ctrlStand = makeMesh('cab_control_stand', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.72 * S, 0.36 * S, 0.025 * S, 2, 2.5)), matTrim);
    ctrlStand.position.set(-0.36 * S, L.deckTopY + 0.38 * S, L.cabFrontZ - 0.36 * S);
    const throttleHandle = makeMesh('cab_throttle_lever', makeRoundedBox(0.05 * S, 0.22 * S, 0.05 * S, 0.012 * S, 1, 2.5), matBrass);
    throttleHandle.position.set(-0.18 * S, L.deckTopY + 0.80 * S, L.cabFrontZ - 0.36 * S);
    throttleHandle.rotation.x = -0.35;
    chassisPivot.add(ctrlStand, throttleHandle);
    mountSurfaceDecal('cab_gauge_cluster', ctrlStand, matGaugeDecal, [0.54 * S, 0.24 * S], { face: '-z', surfaceOffset: 0.005 * S, offsetUV: [0, 0.14 * S] });

    const seatZ = (L.cabFrontZ + L.cabRearZ) * 0.5 - 0.14 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cushion = makeMesh(`cab_seat_base_${tag}`, makeRoundedBox(0.46 * S, 0.14 * S, 0.44 * S, 0.03 * S, 2, 2.3), matRubber);
        cushion.position.set(sgn * 0.44 * S, L.deckTopY + 0.34 * S, seatZ);
        const backrest = makeMesh(`cab_seat_back_${tag}`, makeRoundedBox(0.44 * S, 0.52 * S, 0.12 * S, 0.03 * S, 2, 2.3), matRubber);
        backrest.position.set(sgn * 0.44 * S, L.deckTopY + 0.62 * S, seatZ - 0.18 * S);
        const pedestal = makeMesh(`cab_seat_pedestal_${tag}`, makeRoundedBox(0.18 * S, 0.28 * S, 0.18 * S, 0.018 * S, 1, 2.5), matTrim);
        pedestal.position.set(sgn * 0.44 * S, L.deckTopY + 0.16 * S, seatZ);
        chassisPivot.add(cushion, backrest, pedestal);
    }

    // Cab Roof Details: Front Numberboard, 3-Chime Brass Air Horn (Asymmetric +X) & Radio Beacon (-X)
    const numBox = makeMesh('cab_roof_numberboard', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.22 * S, 0.24 * S, 0.02 * S, 2, 2.5)), matTrim);
    numBox.position.set(0, L.roofY + 0.10 * S, L.cabFrontZ - 0.26 * S);
    chassisPivot.add(numBox);
    mountSurfaceDecal('cab_front_number_decal', numBox, matNumberDecal, [0.74 * S, 0.17 * S], { face: '+z', surfaceOffset: 0.005 * S });

    const hornGeo = makeLatheProfile([[0, 0], [0.025 * S, 0], [0.028 * S, 0.12 * S], [0.072 * S, 0.30 * S], [0.062 * S, 0.31 * S], [0, 0.26 * S]], 10);
    hornGeo.rotateX(Math.PI * 0.5);
    const hornBase = makeMesh('air_horn_manifold', makeRoundedBox(0.28 * S, 0.07 * S, 0.14 * S, 0.014 * S, 1, 2.5), matBrass);
    hornBase.position.set(0.32 * S, L.roofY + 0.06 * S, L.cabRearZ + 0.48 * S);
    chassisPivot.add(hornBase);
    for (const [idx, ox] of [-0.09 * S, 0, 0.09 * S].entries()) {
        const trumpet = makeMesh(`air_horn_chime_${idx + 1}`, hornGeo, matBrass);
        trumpet.position.set(0.32 * S + ox, L.roofY + 0.10 * S, L.cabRearZ + 0.48 * S);
        if (idx === 1) trumpet.scale.set(1.12, 1.12, 1.24);
        chassisPivot.add(trumpet);
    }
    hornGeo.dispose();

    const beaconBase = makeMesh('roof_beacon_base', makeRoundedBox(0.16 * S, 0.08 * S, 0.16 * S, 0.02 * S, 1, 2.4), matTrim);
    beaconBase.position.set(-0.38 * S, L.roofY + 0.06 * S, L.cabRearZ + 0.42 * S);
    const beaconDome = makeMesh('roof_beacon_dome', makeRoundedBox(0.12 * S, 0.12 * S, 0.12 * S, 0.04 * S, 2, 2.1), matHeadlight, false);
    beaconDome.position.set(-0.38 * S, L.roofY + 0.14 * S, L.cabRearZ + 0.42 * S);
    makeStrutBetween('roof_radio_antenna', [-0.46 * S, L.roofY + 0.02 * S, L.cabRearZ + 0.24 * S], [-0.48 * S, L.roofY + 0.52 * S, L.cabRearZ + 0.14 * S], [0.016 * S, 0.008 * S], matSteel, { parent: chassisPivot });
    chassisPivot.add(beaconBase, beaconDome);

    // 5. Long Diesel Engine Hood, Recessed Side Louvers, Livery Decals & Top Exhaust/Fans
    const hoodLen = L.cabRearZ - L.hoodRearZ + 0.06 * S;
    const hoodH = L.hoodTopY - L.deckTopY;
    const hoodCenterZ = L.hoodRearZ + hoodLen * 0.5;
    const longHood = markNamedPart(makeMesh('long_engine_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, hoodH + 0.06 * S, hoodLen, 0.065 * S, 2, 2.45)), matBody));
    longHood.position.set(0, L.deckTopY + hoodH * 0.5 - 0.03 * S, hoodCenterZ);
    chassisPivot.add(longHood);

    const hoodCrown = makeMesh('long_hood_crown', makeRoundedBox(L.hoodW - 0.16 * S, 0.10 * S, hoodLen - 0.18 * S, 0.03 * S, 2, 2.4), matTrim);
    hoodCrown.position.set(0, L.hoodTopY + 0.02 * S, hoodCenterZ);
    chassisPivot.add(hoodCrown);

    const brakeBlister = makeMesh('dynamic_brake_blister', bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW + 0.18 * S, 0.42 * S, 0.96 * S, 0.04 * S, 2, 2.4)), matBody);
    brakeBlister.position.set(0, L.hoodTopY - 0.26 * S, L.cabRearZ - 0.72 * S);
    chassisPivot.add(brakeBlister);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const faceStr = sgn > 0 ? '+x' : '-x';
        mountSurfaceDecal(`hood_livery_${tag}`, longHood, matLiveryDecal, [Math.min(1.65 * S, hoodLen * 0.56), 0.74 * S], {
            face: faceStr, surfaceOffset: 0.005 * S, offsetUV: [0, -0.22 * S]
        });
        for (const [li, zFrac] of [0.22, -0.34].entries()) {
            const louver = makeMesh(`hood_louver_${tag}_${li + 1}`, makeRecessedPanel(0.06 * S, 0.44 * S, 0.72 * S, 0.024 * S, 0.032 * S, 0.008 * S, { upAxis: faceStr }), matTrim);
            louver.position.set(sgn * (L.hoodHalfW + 0.012 * S), L.hoodTopY - 0.34 * S, hoodCenterZ + hoodLen * zFrac);
            chassisPivot.add(louver);
        }
    }

    // Exhaust Stack & Twin Rotary Roof Radiator Cooling Fans
    const exhaustStack = markNamedPart(makeMesh('diesel_exhaust_stack', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.48 * S, 0.035 * S, 2, 2.4)), matTrim));
    exhaustStack.position.set(0, L.hoodTopY + 0.14 * S, L.cabRearZ - 0.54 * S);
    const exhaustRim = makeMesh('diesel_exhaust_rim', makeRoundedBox(0.24 * S, 0.06 * S, 0.38 * S, 0.02 * S, 1, 2.5), matRubber);
    exhaustRim.position.set(0, L.hoodTopY + 0.25 * S, L.cabRearZ - 0.54 * S);
    chassisPivot.add(exhaustStack, exhaustRim);

    const shroudGeo = makeLatheProfile([
        [0, 0], [L.rFan + 0.07 * S, 0], [L.rFan + 0.08 * S, 0.12 * S],
        [L.rFan + 0.02 * S, 0.14 * S], [L.rFan - 0.02 * S, 0.12 * S], [0, 0.03 * S]
    ], 14);
    for (const [fTag, fZ] of [['f', hoodCenterZ - hoodLen * 0.08], ['r', hoodCenterZ - hoodLen * 0.34]]) {
        const shroud = makeMesh(`radiator_fan_shroud_${fTag}`, shroudGeo, matTrim);
        shroud.position.set(0, L.hoodTopY + 0.04 * S, fZ);
        chassisPivot.add(shroud);

        const fanPivot = markNamedPart(mountPivotAtLocal(`fan_${fTag}_pivot`, chassisPivot, [0, L.hoodTopY + 0.11 * S, fZ], {
            role: 'rotor_spin', axes: ['y'], limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 45, spinAxis: 'y' }
        }));
        const hub = makeMesh(`fan_hub_${fTag}`, makeRoundedBox(0.11 * S, 0.06 * S, 0.11 * S, 0.03 * S, 1, 2.2), matBrass);
        fanPivot.add(hub);
        for (let b = 0; b < 6; b++) {
            const ang = (b / 6) * Math.PI * 2;
            const blade = makeMesh(`fan_blade_${fTag}_${b + 1}`, makeRoundedBox(0.085 * S, 0.018 * S, L.rFan * 0.88, 0.006 * S, 1, 2.6), matSteel);
            blade.position.set(Math.sin(ang) * L.rFan * 0.46, 0, Math.cos(ang) * L.rFan * 0.46);
            blade.rotation.set(0.24, ang, 0);
            fanPivot.add(blade);
        }
    }
    shroudGeo.dispose();

    // Rear Hood Grille, Marker Lamps & Service Ladder (Back-3/4 Polish)
    const rearGrille = makeMesh('rear_radiator_grille', makeRecessedPanel(0.92 * S, 0.78 * S, 0.08 * S, 0.03 * S, 0.04 * S, 0.008 * S), matTrim);
    rearGrille.rotation.y = Math.PI;
    rearGrille.position.set(0, L.hoodTopY - 0.56 * S, L.hoodRearZ - 0.01 * S);
    chassisPivot.add(rearGrille);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`rear_marker_bezel_${tag}`, makeRoundedBox(0.16 * S, 0.16 * S, 0.06 * S, 0.02 * S, 1, 2.4), matTrim);
        tlBezel.position.set(sgn * 0.48 * S, L.deckTopY + 0.34 * S, L.hoodRearZ - 0.02 * S);
        const tlLens = makeMesh(`rear_marker_lens_${tag}`, makeRoundedBox(0.10 * S, 0.10 * S, 0.03 * S, 0.02 * S, 1, 2.3), matTailLight, false);
        tlLens.position.set(sgn * 0.48 * S, L.deckTopY + 0.34 * S, L.hoodRearZ - 0.052 * S);
        chassisPivot.add(tlBezel, tlLens);
    }

    for (const lOff of [-0.16 * S, 0.16 * S]) {
        makeStrutBetween(`rear_ladder_rail_${lOff > 0 ? 'l' : 'r'}`,
            [lOff, L.deckTopY - 0.02 * S, L.hoodRearZ - 0.08 * S],
            [lOff, L.hoodTopY + 0.02 * S, L.hoodRearZ - 0.08 * S], 0.016 * S, matSteel, { parent: chassisPivot });
    }
    for (let r = 0; r < 5; r++) {
        const ry = L.deckTopY + (0.24 + r * 0.30) * S;
        makeStrutBetween(`rear_ladder_rung_${r + 1}`, [-0.16 * S, ry, L.hoodRearZ - 0.08 * S], [0.16 * S, ry, L.hoodRearZ - 0.08 * S], 0.013 * S, matSteel, { parent: chassisPivot });
    }

    // 6. Side Walkway Safety Handrails (Long Hood + Front Nose)
    const railTopY = L.deckTopY + 0.92 * S;
    const railX = L.halfW - 0.065 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const postZs = [L.hoodRearZ - 0.16 * S, hoodCenterZ - hoodLen * 0.22, hoodCenterZ + hoodLen * 0.18, L.cabRearZ - 0.08 * S];
        for (const [pi, pz] of postZs.entries()) {
            makeStrutBetween(`handrail_post_${tag}_${pi + 1}`, [sgn * railX, L.deckTopY - 0.02 * S, pz], [sgn * railX, railTopY, pz], 0.018 * S, matStripe, { parent: chassisPivot });
        }
        const railGeo = makeTaperedTube(postZs.map((pz) => [sgn * railX, railTopY, pz]), 0.020 * S, 10, 6);
        chassisPivot.add(makeMesh(`handrail_top_${tag}`, railGeo, matStripe));
        railGeo.dispose();

        // Front nose short stanchion & rail
        makeStrutBetween(`front_handrail_post_${tag}`, [sgn * railX, L.deckTopY - 0.02 * S, L.halfL - 0.14 * S], [sgn * railX, railTopY, L.halfL - 0.14 * S], 0.018 * S, matStripe, { parent: chassisPivot });
        makeStrutBetween(`front_handrail_bar_${tag}`, [sgn * railX, railTopY, L.halfL - 0.14 * S], [sgn * railX, railTopY, L.cabFrontZ - 0.02 * S], 0.020 * S, matStripe, { parent: chassisPivot });
    }

    // 7. Twin 2-Axle Railway Bogies (Trucks) & 8 Flanged Steel Wheels
    const wheelProfile = [
        [0, -L.wheelW * 0.5],
        [L.rWheel + 0.045 * S, -L.wheelW * 0.5],
        [L.rWheel + 0.045 * S, -L.wheelW * 0.34],
        [L.rWheel, -L.wheelW * 0.28],
        [L.rWheel, L.wheelW * 0.46],
        [L.rWheel * 0.74, L.wheelW * 0.5],
        [L.rWheel * 0.74, L.wheelW * 0.30],
        [L.rWheel * 0.28, L.wheelW * 0.30],
        [L.rWheel * 0.26, L.wheelW * 0.52],
        [0, L.wheelW * 0.52]
    ];
    const wheelGeoL = makeLatheProfile(wheelProfile, 16);
    wheelGeoL.rotateZ(-Math.PI * 0.5);
    const wheelGeoR = makeLatheProfile(wheelProfile, 16);
    wheelGeoR.rotateZ(Math.PI * 0.5);

    const springGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.105 * S, 0.06 * S], [0.088 * S, 0.12 * S],
        [0.105 * S, 0.18 * S], [0.088 * S, 0.24 * S], [0.105 * S, 0.30 * S], [0, 0.30 * S]
    ], 10);

    for (const [bTag, bogieZ] of [['f', L.frontBogieZ], ['r', L.rearBogieZ]]) {
        const bogiePivot = markNamedPart(mountPivotAtLocal(`bogie_${bTag}_pivot`, chassisPivot, [0, L.rWheel, bogieZ], {
            role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-14, 14] }
        }));

        // Bolster Center Pin connecting Bogie to Underframe Deck
        makeStrutBetween(`bogie_bolster_pin_${bTag}`, [0, 0.06 * S, 0], [0, L.deckBotY - L.rWheel + 0.08 * S, 0], 0.16 * S, matTrim, { parent: bogiePivot });
        const bolster = makeMesh(`bogie_bolster_${bTag}`, makeRoundedBox(L.railHalfGauge * 2.28, 0.18 * S, 0.44 * S, 0.02 * S, 2, 2.5), matTrim);
        bolster.position.set(0, 0.22 * S, 0);
        bogiePivot.add(bolster);

        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            const sideFrame = makeMesh(`bogie_sideframe_${bTag}${sTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.34 * S, L.bogieAxleHalf * 2 + 0.72 * S, 0.024 * S, 2, 2.5)), matTrim);
            sideFrame.position.set(sgn * (L.railHalfGauge + 0.16 * S), 0.10 * S, 0);
            bogiePivot.add(sideFrame);

            for (const spZ of [-0.14 * S, 0.14 * S]) {
                const spring = makeMesh(`bogie_spring_${bTag}${sTag}_${spZ > 0 ? 'a' : 'b'}`, springGeo, matSteel);
                spring.position.set(sgn * (L.railHalfGauge + 0.16 * S), 0.12 * S, spZ);
                bogiePivot.add(spring);
            }
        }

        for (const [aIdx, localZ] of [-L.bogieAxleHalf, L.bogieAxleHalf].entries()) {
            const aTag = `${bTag}${aIdx + 1}`;
            makeStrutBetween(`axle_shaft_${aTag}`, [-L.railHalfGauge - 0.12 * S, 0, localZ], [L.railHalfGauge + 0.12 * S, 0, localZ], 0.055 * S, matTrim, { parent: bogiePivot });

            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const wPivot = mountPivotAtLocal(`wheel_${aTag}${side}_pivot`, bogiePivot, [sgn * L.railHalfGauge, 0, localZ], {
                    role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
                });
                const wMesh = makeMesh(`wheel_mesh_${aTag}${side}`, side === 'l' ? wheelGeoL : wheelGeoR, matWheel);
                const hubCap = makeMesh(`wheel_hub_${aTag}${side}`, makeRoundedBox(0.06 * S, 0.14 * S, 0.14 * S, 0.025 * S, 1, 2.3), matBrass);
                hubCap.position.set(sgn * (L.wheelW * 0.52), 0, 0);
                wPivot.add(wMesh, hubCap);
            }
        }
    }
    wheelGeoL.dispose();
    wheelGeoR.dispose();
    springGeo.dispose();

    // Sockets & Colliders
    addSocket('driver_seat', chassisPivot, [-0.44 * S, L.deckTopY + 0.42 * S, seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx', chassisPivot, [0, L.hoodTopY + 0.28 * S, L.cabRearZ - 0.54 * S], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
    addAutoCollider(chassisPivot, { name: 'col_loco_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontBogieZ - L.rearBogieZ).toFixed(4))
        }
    });
}