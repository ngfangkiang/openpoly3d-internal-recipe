// Asset: car_carrier_trailer | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Double-deck hydraulic car carrier semi-trailer with articulated loading ramp,
// telescoping pistons, bogie suspension, gooseneck kingpin, and 512px fleet livery.

export const meta = {
    id: 'car_carrier_trailer',
    name: 'Car Carrier Trailer',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['towable_trailer', 'double_deck_carrier', 'hydraulic_ramp'],
    sceneTags: ['vehicle', 'trailer', 'car_carrier', 'logistics', 'industrial', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fleet_blue', options: ['fleet_blue', 'crimson_hauler', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trailerLength: { type: 'number', group: 'proportion', default: 8.4, min: 7.4, max: 9.6, step: 0.2 },
        upperDeckEnabled: { type: 'boolean', group: 'structure', default: true },
        axleCount: { type: 'number', group: 'structure', default: 2, min: 2, max: 3, step: 1 },
        rampOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Tandem Double-Deck',
            values: { colorway: 'fleet_blue', accentColor: '', trailerLength: 8.4, upperDeckEnabled: true, axleCount: 2, rampOpen: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Single-Deck Flat',
            values: { colorway: 'hazard_amber', accentColor: '', trailerLength: 7.4, upperDeckEnabled: false, axleCount: 2, rampOpen: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tri-Axle Loading',
            values: { colorway: 'crimson_hauler', accentColor: '', trailerLength: 9.6, upperDeckEnabled: true, axleCount: 3, rampOpen: 0.85, nightMode: false }
        },
        night_or_state: {
            label: 'Night Convoy Tri-Axle',
            values: { colorway: 'fleet_blue', accentColor: '#FF9E2C', trailerLength: 8.4, upperDeckEnabled: true, axleCount: 3, rampOpen: 0.0, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Flatbed Unload',
            values: { colorway: 'crimson_hauler', accentColor: '#00E5FF', trailerLength: 8.8, upperDeckEnabled: false, axleCount: 3, rampOpen: 1.0, nightMode: false }
        }
    },
    relatedAssets: ['heavy_semi_tractor', 'sport_coupe_sedan', 'flatbed_tow_truck', 'highway_guardrail_module'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        buildVehicleWheel, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fleet_blue', 'crimson_hauler', 'hazard_amber'], 'fleet_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trailerLength = clamp(options.trailerLength, 7.4, 9.6, 8.4);
    const upperDeckEnabled = options.upperDeckEnabled !== undefined ? Boolean(options.upperDeckEnabled) : true;
    const axleCount = clampInt(options.axleCount, 2, 3, 2);
    const rampOpen = clamp(options.rampOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, trailerLength, upperDeckEnabled, axleCount, rampOpen, nightMode });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fleet_blue: { frame: '#2B5EA7', deck: '#47505C', trim: '#232830', rim: '#C4CFD9', caliper: '#E63946', marker: '#FF9E2C' },
        crimson_hauler: { frame: '#C2353E', deck: '#444B56', trim: '#1E222A', rim: '#D2DAE2', caliper: '#FFB703', marker: '#FF9E2C' },
        hazard_amber: { frame: '#D98A1C', deck: '#3E4550', trim: '#1D2128', rim: '#BCC6D1', caliper: '#E63946', marker: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.fleet_blue;
    const markerHex = resolveHex(accentColor, pal.marker);

    const S = 1.0;
    const halfL = trailerLength * 0.5;
    const rearBogieLen = axleCount === 3 ? 3.25 : 2.28;
    const bogieFrontZ = -halfL + rearBogieLen + 0.25;
    const gooseneckLen = 1.62;
    const gooseneckRearZ = halfL - gooseneckLen;
    const axleSpacing = 1.02;
    const lastAxleZ = -halfL + 0.82;
    const bogieCenterZ = lastAxleZ + (axleCount - 1) * axleSpacing * 0.5;

    const L = strictLayout({
        S,
        length: trailerLength,
        halfL,
        width: 2.48,
        halfW: 1.24,
        trackRunwayX: 0.72,
        trackRunwayW: 0.62,
        rWheel: 0.44,
        tireW: 0.28,
        trackHalfW: 1.04,
        lowerDeckY: 0.56,
        rearDeckY: 1.04,
        gooseneckY: 1.26,
        upperDeckY: 2.48,
        gantryTopY: 3.18,
        gooseneckLen,
        gooseneckRearZ,
        bogieFrontZ,
        axleSpacing,
        lastAxleZ,
        bogieCenterZ,
        kingpinZ: halfL - 0.58,
        rampLen: 1.98,
        rampExtLen: 0.62,
        upperDeckEnabled,
        axleCount
    });

    const matFrame = makeMat('mat_trailer_frame', 'primary_surface', {
        color: pal.frame, roughness: roleProfile.roughnessLadder?.armorOrPaint ?? 0.28,
        metalness: 0.22, hdrClearcoat: 0.48, microKind: 'panel_lines'
    });
    const matDeck = makeMat('mat_trailer_deck', 'secondary_trim', {
        color: pal.deck, roughness: 0.72, metalness: 0.34, hdrMetalness: 0.62, microKind: 'metal'
    });
    const matDarkIron = makeMat('mat_trailer_iron', 'metal_hardware', {
        color: pal.trim, roughness: 0.58, metalness: 0.48, hdrMetalness: 0.78
    });
    const matGalv = makeMat('mat_trailer_galv', 'metal_hardware', {
        color: '#9AA6B2', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
    });
    const matChrome = makeMat('mat_trailer_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTire = makeMat('mat_trailer_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_trailer_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_trailer_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_trailer_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matHoseRed = makeMat('mat_hose_red', 'cloth_accent', { color: '#C93B4B', roughness: 0.64, metalness: 0.04, microKind: 'rubber' });
    const matHoseBlue = makeMat('mat_hose_blue', 'cloth_accent', { color: '#2F6FD6', roughness: 0.64, metalness: 0.04, microKind: 'rubber' });
    const matHazard = makeMat('mat_hazard_yellow', 'secondary_trim', { color: '#E8A825', roughness: 0.42, metalness: 0.08 });
    const matAmberLight = makeMat('mat_amber_marker', 'emissive_core', {
        color: markerHex, roughness: 0.14, metalness: 0.06,
        emissive: markerHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: markerHex, dayEmissiveIntensity: 0.25,
        nightEmissive: markerHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_rear_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matWorkLight = makeMat('mat_work_flood', 'emissive_core', {
        color: '#FFF4DC', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF4DC', emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: '#FFF4DC', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FFF4DC', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalLivery = makeCanvasDecal('decal_fleet_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#181C24';
        ctx.fillRect(10, 14, w - 20, h - 28);
        ctx.strokeStyle = '#E8A825';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 18, w - 28, h - 36);
        ctx.fillStyle = '#E8A825';
        ctx.fillRect(24, 28, 72, h - 56);
        ctx.fillStyle = '#181C24';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CC', 60, h * 0.5, 64);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('AUTO TRANSIT', 114, h * 0.40, w - 140);
        ctx.fillStyle = '#A8B6C6';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('MAX LOAD 24T · HYD DECK', 114, h * 0.70, w - 140);
    }, { width: 512, height: 144, roughness: 0.42, metalness: 0.08 });

    const decalHazard = makeCanvasDecal('decal_rear_chevron', (ctx, w, h) => {
        ctx.fillStyle = '#E8A825';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1C2026';
        for (let i = -h; i < w + h; i += 44) {
            ctx.beginPath();
            ctx.moveTo(i, h);
            ctx.lineTo(i + 22, h);
            ctx.lineTo(i + 22 + h * 0.7, 0);
            ctx.lineTo(i + h * 0.7, 0);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 512, height: 96, roughness: 0.36, metalness: 0.06, transparent: false });

    const decalGauge = makeCanvasDecal('decal_hyd_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#EEF4F9';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#252C36';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, -Math.PI * 0.25, Math.PI * 0.15);
        ctx.stroke();
        ctx.strokeStyle = '#1D222B';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.56, cy - r * 0.42);
        ctx.stroke();
        ctx.fillStyle = '#1D222B';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + r * 0.52, r * 1.1);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fleet_blue;
        const mx = rHex(applied.accentColor, p.marker);
        if (matByName.mat_trailer_frame) matByName.mat_trailer_frame.color.set(p.frame);
        if (matByName.mat_trailer_deck) matByName.mat_trailer_deck.color.set(p.deck);
        if (matByName.mat_trailer_iron) matByName.mat_trailer_iron.color.set(p.trim);
        if (matByName.mat_trailer_rim) matByName.mat_trailer_rim.color.set(p.rim);
        if (matByName.mat_trailer_caliper) matByName.mat_trailer_caliper.color.set(p.caliper);
        if (matByName.mat_amber_marker) {
            matByName.mat_amber_marker.color.set(mx);
            setDayEmissive(matByName.mat_amber_marker, mx, 0.25);
            setNightEmissive(matByName.mat_amber_marker, mx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // --- 1. Main Lower Drop-Deck Frame & Gooseneck Chassis ---
    const dropSpanLen = L.gooseneckRearZ - L.bogieFrontZ;
    const dropMidZ = (L.gooseneckRearZ + L.bogieFrontZ) * 0.5;
    const rearSpanLen = L.bogieFrontZ - (-L.halfL + 0.06);
    const rearMidZ = (L.bogieFrontZ + (-L.halfL + 0.06)) * 0.5;
    const gooseMidZ = (L.halfL + L.gooseneckRearZ) * 0.5;

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const railX = sgn * (L.halfW - 0.08);
        const runwayX = sgn * L.trackRunwayX;

        const dropRail = makeMesh(`drop_side_rail_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.24, dropSpanLen + 0.16, 0.018, 2, 2.4)), matFrame);
        dropRail.position.set(railX, L.lowerDeckY, dropMidZ);
        chassisPivot.add(dropRail);

        const rearRail = makeMesh(`rear_side_rail_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.20, rearSpanLen + 0.12, 0.018, 2, 2.4)), matFrame);
        rearRail.position.set(railX, L.rearDeckY, rearMidZ);
        chassisPivot.add(rearRail);

        const gooseRail = makeMesh(`gooseneck_rail_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.24, L.gooseneckLen, 0.018, 2, 2.4)), matFrame);
        gooseRail.position.set(railX, L.gooseneckY, gooseMidZ);
        chassisPivot.add(gooseRail);

        makeStrutBetween(`goose_knee_${sideTag}`, [railX, L.gooseneckY - 0.02, L.gooseneckRearZ + 0.05], [railX, L.lowerDeckY + 0.02, L.gooseneckRearZ - 0.28], 0.085, matFrame, { embed: 0.03, parent: chassisPivot });
        makeStrutBetween(`bogie_step_${sideTag}`, [railX, L.lowerDeckY + 0.02, L.bogieFrontZ + 0.24], [railX, L.rearDeckY - 0.02, L.bogieFrontZ - 0.08], 0.08, matFrame, { embed: 0.03, parent: chassisPivot });

        // Lower car treadway runways (recessed perforated-style channels)
        const dropRunway = makeMesh(`lower_runway_drop_${sideTag}`, makeRecessedPanel(L.trackRunwayW, 0.09, dropSpanLen - 0.06, 0.045, 0.032, 0.008, { upAxis: '+y' }), matDeck);
        dropRunway.position.set(runwayX, L.lowerDeckY + 0.04, dropMidZ);
        chassisPivot.add(dropRunway);

        const rearRunway = makeMesh(`lower_runway_rear_${sideTag}`, makeRecessedPanel(L.trackRunwayW, 0.08, rearSpanLen - 0.14, 0.045, 0.028, 0.008, { upAxis: '+y' }), matDeck);
        rearRunway.position.set(runwayX, L.rearDeckY + 0.035, rearMidZ);
        chassisPivot.add(rearRunway);

        // Angled transition ramp plates from drop-deck up onto rear bogie deck
        const transLen = Math.hypot(0.56, L.rearDeckY - L.lowerDeckY);
        const transAng = Math.atan2(L.rearDeckY - L.lowerDeckY, 0.56);
        const transPlate = makeMesh(`bogie_transition_plate_${sideTag}`, makeRoundedBox(L.trackRunwayW - 0.04, 0.06, transLen, 0.01, 2, 2.5), matGalv);
        transPlate.position.set(runwayX, (L.lowerDeckY + L.rearDeckY) * 0.5 + 0.04, L.bogieFrontZ + 0.18);
        transPlate.rotation.x = transAng;
        chassisPivot.add(transPlate);

        // Side marker amber LEDs along lower rail
        for (let m = 0; m < 3; m++) {
            const mz = L.bogieFrontZ + 0.35 + (dropSpanLen - 0.7) * (m / 2);
            const markerHousing = makeMesh(`side_marker_base_${sideTag}_${m}`, makeRoundedBox(0.035, 0.055, 0.11, 0.008, 1, 2.5), matDarkIron);
            markerHousing.position.set(sgn * (L.halfW - 0.002), L.lowerDeckY - 0.02, mz);
            const markerLens = makeMesh(`side_marker_led_${sideTag}_${m}`, makeRoundedBox(0.022, 0.032, 0.075, 0.006, 1, 2.5), matAmberLight, false);
            markerLens.position.set(sgn * (L.halfW + 0.014), L.lowerDeckY - 0.02, mz);
            chassisPivot.add(markerHousing, markerLens);
        }

        // Livery plate mounted on outer gooseneck rail
        const liveryPlate = makeMesh(`livery_panel_${sideTag}`, makeRoundedBox(0.028, 0.34, 1.24, 0.008, 1, 2.5), matDarkIron);
        liveryPlate.position.set(sgn * (L.halfW - 0.004), L.gooseneckY + 0.10, gooseMidZ);
        chassisPivot.add(liveryPlate);
        mountSurfaceDecal(`livery_decal_${sideTag}`, liveryPlate, decalLivery, [1.16, 0.30], { face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 });
    }

    // Crossmembers tying left & right lower rails together
    const crossZs = [
        L.halfL - 0.16, L.gooseneckRearZ + 0.14,
        dropMidZ + dropSpanLen * 0.32, dropMidZ, dropMidZ - dropSpanLen * 0.32,
        L.bogieFrontZ - 0.06, -L.halfL + 0.16
    ];
    for (const [idx, cz] of crossZs.entries()) {
        const cy = cz >= L.gooseneckRearZ ? L.gooseneckY - 0.04 : (cz <= L.bogieFrontZ ? L.rearDeckY - 0.04 : L.lowerDeckY - 0.04);
        const beam = makeMesh(`chassis_crossmember_${idx}`, makeRoundedBox(L.width - 0.24, 0.11, 0.12, 0.014, 2, 2.5), matDarkIron);
        beam.position.set(0, cy, cz);
        chassisPivot.add(beam);
    }

    // Front gooseneck deck plate, headboard & fifth-wheel kingpin assembly
    const gooseDeck = makeMesh('gooseneck_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.16, 0.10, L.gooseneckLen - 0.08, 0.014, 2, 2.4)), matDeck);
    gooseDeck.position.set(0, L.gooseneckY + 0.08, gooseMidZ);
    const frontHeadboard = makeMesh('front_headboard', makeRecessedPanel(L.width - 0.12, 0.72, 0.12, 0.06, 0.04, 0.012, { upAxis: '+z' }), matFrame);
    frontHeadboard.position.set(0, L.gooseneckY + 0.44, L.halfL - 0.06);
    const kingpinPlate = makeMesh('kingpin_skid_plate', makeRoundedBox(1.32, 0.06, 0.94, 0.012, 2, 2.5), matDarkIron);
    kingpinPlate.position.set(0, L.gooseneckY - 0.13, L.kingpinZ);
    const kingpinGeo = makeLatheProfile([[0, 0], [0.075, 0], [0.075, 0.04], [0.042, 0.05], [0.042, 0.13], [0.062, 0.14], [0.062, 0.18], [0, 0.18]], 12);
    const kingpin = makeMesh('kingpin_pin', kingpinGeo, matChrome);
    kingpin.position.set(0, L.gooseneckY - 0.31, L.kingpinZ);
    kingpinGeo.dispose();
    chassisPivot.add(gooseDeck, frontHeadboard, kingpinPlate, kingpin);

    // Front coiled pneumatic brake lines (red/blue asymmetry on front bulkhead)
    const makeCoilPoints = (xBase, zStart) => {
        const pts = [];
        for (let i = 0; i <= 14; i++) {
            const t = i / 14;
            const ang = t * Math.PI * 5.0;
            pts.push([xBase + Math.cos(ang) * 0.055, L.gooseneckY + 0.24 - t * 0.34, zStart + 0.08 + Math.sin(ang) * 0.045 + t * 0.06]);
        }
        return pts;
    };
    const hoseRedGeo = makeTaperedTube(makeCoilPoints(0.24, L.halfL), 0.016, 20, 7);
    const hoseBlueGeo = makeTaperedTube(makeCoilPoints(-0.24, L.halfL), 0.016, 20, 7);
    chassisPivot.add(makeMesh('air_hose_emergency', hoseRedGeo, matHoseRed), makeMesh('air_hose_service', hoseBlueGeo, matHoseBlue));
    hoseRedGeo.dispose();
    hoseBlueGeo.dispose();

    // --- 2. Retractable Front Landing Gear (Prismatic Slide Pivot) ---
    const landingGearPivot = markNamedPart(mountPivotAtLocal('landing_gear_pivot', chassisPivot, [0, L.gooseneckY - 0.12, L.gooseneckRearZ + 0.24], {
        role: 'landing_gear', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.32, 0.24] }
    }));
    const lgOffset = makeOffsetGroup(landingGearPivot, 'landing_gear_offset', { pos: [0, 0, 0] });
    const lgDropH = L.gooseneckY - 0.22;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const legOuter = makeMesh(`landing_leg_outer_${tag}`, makeRoundedBox(0.14, lgDropH * 0.62, 0.14, 0.014, 2, 2.5), matDarkIron);
        legOuter.position.set(sgn * 0.72, -lgDropH * 0.30, 0);
        const legInner = makeMesh(`landing_leg_inner_${tag}`, makeRoundedBox(0.10, lgDropH * 0.56, 0.10, 0.012, 2, 2.5), matGalv);
        legInner.position.set(sgn * 0.72, -lgDropH * 0.72, 0);
        const footPad = makeMesh(`landing_foot_${tag}`, makeRoundedBox(0.24, 0.06, 0.28, 0.01, 2, 2.5), matDarkIron);
        footPad.position.set(sgn * 0.72, -lgDropH + 0.02, 0);
        lgOffset.add(legOuter, legInner, footPad);
    }
    makeStrutBetween('landing_gear_brace', [-0.72, -lgDropH * 0.42, 0], [0.72, -lgDropH * 0.42, 0], 0.032, matDarkIron, { parent: lgOffset });
    // Asymmetric right-side landing gear crank handle (-X side)
    makeStrutBetween('landing_crank_shaft', [-0.72, -0.26, 0], [-1.14, -0.26, 0], 0.022, matChrome, { parent: lgOffset });
    makeStrutBetween('landing_crank_arm', [-1.14, -0.26, 0], [-1.14, -0.46, 0.08], 0.018, matChrome, { parent: lgOffset });
    const crankGrip = makeMesh('landing_crank_grip', makeRoundedBox(0.12, 0.036, 0.036, 0.01, 1, 2.5), matHazard);
    crankGrip.position.set(-1.20, -0.46, 0.08);
    lgOffset.add(crankGrip);

    // --- 3. Macro Hero Asymmetry: Left Hydraulic Control Station & Right Chock Rack ---
    const hydBox = makeMesh('hyd_powerpack_box', makeRecessedPanel(0.32, 0.42, 0.68, 0.03, 0.04, 0.01, { upAxis: '+x' }), matDarkIron);
    hydBox.position.set(L.halfW - 0.14, L.lowerDeckY + 0.34, L.gooseneckRearZ - 0.58);
    chassisPivot.add(hydBox);
    const gaugeBezelGeo = makeLatheProfile([[0, 0], [0.068, 0], [0.068, 0.035], [0, 0.035]], 14);
    gaugeBezelGeo.rotateZ(-Math.PI * 0.5);
    const gaugeBezel = makeMesh('hyd_pressure_gauge', gaugeBezelGeo, matChrome);
    gaugeBezel.position.set(L.halfW + 0.015, L.lowerDeckY + 0.44, L.gooseneckRearZ - 0.42);
    gaugeBezelGeo.dispose();
    chassisPivot.add(gaugeBezel);
    mountSurfaceDecal('hyd_gauge_dial', gaugeBezel, decalGauge, [0.118, 0.118], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 });

    const leverMats = [matHoseRed, matHazard, matHoseBlue];
    for (let lv = 0; lv < 3; lv++) {
        const lz = L.gooseneckRearZ - 0.56 - lv * 0.11;
        makeStrutBetween(`hyd_lever_${lv}`, [L.halfW - 0.02, L.lowerDeckY + 0.42, lz], [L.halfW + 0.12, L.lowerDeckY + 0.56, lz], 0.012, matChrome, { parent: chassisPivot });
        const knob = makeMesh(`hyd_lever_knob_${lv}`, makeRoundedBox(0.036, 0.044, 0.036, 0.012, 1, 2.5), leverMats[lv]);
        knob.position.set(L.halfW + 0.12, L.lowerDeckY + 0.57, lz);
        chassisPivot.add(knob);
    }

    // Right side under-deck storage toolbox (-X asymmetry)
    const sideToolbox = makeMesh('side_toolbox_r', makeRecessedPanel(0.36, 0.32, 0.86, 0.028, 0.035, 0.01, { upAxis: '-x' }), matDarkIron);
    sideToolbox.position.set(-L.halfW + 0.18, L.lowerDeckY - 0.16, dropMidZ + 0.55);
    chassisPivot.add(sideToolbox);

    // Wheel chocks & tie-down ratchets on lower runways
    const chockPts = [[0, 0], [0.16, 0], [0.03, 0.12], [0, 0.12]];
    const chockGeo = makeBeveledExtrude(chockPts, 0.24, 0.008, { axis: 'x', cornerRadius: 0.006 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const chock = makeMesh(`lower_wheel_chock_${tag}`, chockGeo, matHazard);
        chock.position.set(sgn * L.trackRunwayX, L.lowerDeckY + 0.08, dropMidZ + 0.85);
        chassisPivot.add(chock);
    }
    chockGeo.dispose();

    // --- 4. Rear Bogie Axles, Air Suspension, Mudguards & Radial-AO Wheels ---
    const fenderGeo = new THREE.TorusGeometry(L.rWheel + 0.068, 0.042, 6, 16, Math.PI);
    fenderGeo.rotateY(Math.PI * 0.5);
    const airbagGeo = makeLatheProfile([[0, 0], [0.11, 0], [0.13, 0.08], [0.11, 0.16], [0.13, 0.24], [0.10, 0.30], [0, 0.30]], 10);

    for (let a = 0; a < L.axleCount; a++) {
        const az = L.lastAxleZ + a * L.axleSpacing;
        makeStrutBetween(`bogie_axle_tube_${a}`, [-L.trackHalfW, L.rWheel, az], [L.trackHalfW, L.rWheel, az], 0.055, matDarkIron, { parent: chassisPivot });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const airBag = makeMesh(`suspension_bag_${a}_${side}`, airbagGeo, matDarkIron);
            airBag.position.set(sgn * (L.trackHalfW - 0.26), L.rWheel + 0.08, az);
            chassisPivot.add(airBag);

            const fender = makeMesh(`bogie_fender_${a}_${side}`, fenderGeo, matDarkIron);
            fender.position.set(sgn * (L.halfW - 0.02), L.rWheel, az);
            chassisPivot.add(fender);

            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_r${a + 1}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, az], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            buildVehicleWheel(`wheel_r${a + 1}${side}`, wPivot, {
                scale: 1.0, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    fenderGeo.dispose();
    airbagGeo.dispose();

    // Rear mudflaps behind rearmost axle
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const mudflap = makeMesh(`rear_mudflap_${tag}`, makeRoundedBox(0.36, 0.44, 0.024, 0.006, 1, 2.4), matDarkIron);
        mudflap.position.set(sgn * L.trackHalfW, 0.44, L.lastAxleZ - L.rWheel - 0.14);
        chassisPivot.add(mudflap);
    }

    // Rear bumper lightbar, tail lamps & chevron safety stripe
    const rearBumper = makeMesh('rear_bumper_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.08, 0.20, 0.14, 0.016, 2, 2.5)), matDarkIron);
    rearBumper.position.set(0, L.rearDeckY - 0.22, -L.halfL + 0.06);
    chassisPivot.add(rearBumper);
    mountSurfaceDecal('rear_chevron_decal', rearBumper, decalHazard, [1.32, 0.14], { face: '-z', surfaceOffset: 0.0045 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.34, 0.12, 0.06, 0.018, 0.028, 0.006, { upAxis: '-z' }), matDarkIron);
        tlBezel.position.set(sgn * 0.94, L.rearDeckY - 0.22, -L.halfL + 0.005);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.28, 0.072, 0.024, 0.008, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.94, L.rearDeckY - 0.22, -L.halfL - 0.022);
        chassisPivot.add(tlBezel, tlLens);
    }

    // --- 5. Structural Side Truss Columns & Articulated Upper Hydraulic Deck ---
    const frontPostZ = L.gooseneckRearZ - 0.10;
    const midPostZ = dropMidZ - 0.15;
    const rearPostZ = -L.halfL + 0.36;
    const trussPostZs = [frontPostZ, midPostZ, rearPostZ];
    let upperDeckOffset = null;

    if (L.upperDeckEnabled) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const postX = sgn * (L.halfW - 0.08);
            for (const [pIdx, pz] of trussPostZs.entries()) {
                const baseY = pz <= L.bogieFrontZ ? L.rearDeckY : L.lowerDeckY;
                const postH = L.gantryTopY - baseY;
                const post = makeMesh(`gantry_post_${tag}_${pIdx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.13, postH, 0.15, 0.016, 2, 2.4)), matFrame);
                post.position.set(postX, baseY + postH * 0.5, pz);
                chassisPivot.add(post);
            }
            // Diagonal structural truss braces between posts
            makeStrutBetween(`truss_diag_f_${tag}`, [postX, L.lowerDeckY + 0.22, frontPostZ], [postX, L.gantryTopY - 0.16, midPostZ], 0.044, matFrame, { embed: 0.02, parent: chassisPivot });
            makeStrutBetween(`truss_diag_r_${tag}`, [postX, L.gantryTopY - 0.16, midPostZ], [postX, L.rearDeckY + 0.22, rearPostZ], 0.044, matFrame, { embed: 0.02, parent: chassisPivot });

            // Top longitudinal header rail
            const headerLen = frontPostZ - rearPostZ + 0.22;
            const headerRail = makeMesh(`gantry_header_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.13, 0.14, headerLen, 0.016, 2, 2.4)), matFrame);
            headerRail.position.set(postX, L.gantryTopY + 0.02, (frontPostZ + rearPostZ) * 0.5);
            chassisPivot.add(headerRail);
        }

        // Front top gantry crossbeam + work floodlights
        const topCrossFront = makeMesh('gantry_top_cross_front', makeRoundedBox(L.width - 0.06, 0.14, 0.16, 0.016, 2, 2.4), matFrame);
        topCrossFront.position.set(0, L.gantryTopY + 0.02, frontPostZ);
        chassisPivot.add(topCrossFront);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const floodHousing = makeMesh(`work_flood_housing_${tag}`, makeRoundedBox(0.16, 0.10, 0.10, 0.012, 1, 2.5), matDarkIron);
            floodHousing.position.set(sgn * 0.82, L.gantryTopY - 0.08, frontPostZ - 0.10);
            const floodLens = makeMesh(`work_flood_lens_${tag}`, makeRoundedBox(0.12, 0.065, 0.024, 0.008, 1, 2.5), matWorkLight, false);
            floodLens.position.set(sgn * 0.82, L.gantryTopY - 0.08, frontPostZ - 0.155);
            chassisPivot.add(floodHousing, floodLens);
        }

        // Articulated Upper Deck Pivot (hinged at frontPostZ, tilts rear downward when rampOpen > 0)
        const upperDeckPivot = markNamedPart(mountPivotAtLocal('upper_deck_pivot', chassisPivot, [0, L.upperDeckY, frontPostZ], {
            role: 'deck_tilt', axes: ['x'], limitsDeg: { x: [-16, 4] }
        }));
        const deckTiltRad = -rampOpen * 0.18;
        upperDeckOffset = makeOffsetGroup(upperDeckPivot, 'upper_deck_offset', { rot: [deckTiltRad, 0, 0] });

        const upperLen = (L.halfL - 0.24) - rearPostZ;
        const upperRearLocalZ = rearPostZ - frontPostZ;
        const upperFrontLocalZ = (L.halfL - 0.24) - frontPostZ;
        const upperMidLocalZ = (upperFrontLocalZ + upperRearLocalZ) * 0.5;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const uRunway = makeMesh(`upper_runway_${tag}`, makeRecessedPanel(L.trackRunwayW, 0.10, upperLen, 0.045, 0.032, 0.008, { upAxis: '+y' }), matDeck);
            uRunway.position.set(sgn * L.trackRunwayX, 0, upperMidLocalZ);
            const uRail = makeMesh(`upper_guard_rail_${tag}`, makeRoundedBox(0.065, 0.14, upperLen - 0.08, 0.01, 2, 2.5), matFrame);
            uRail.position.set(sgn * (L.halfW - 0.18), 0.09, upperMidLocalZ);
            upperDeckOffset.add(uRunway, uRail);
        }

        for (let c = 0; c < 4; c++) {
            const cz = upperRearLocalZ + 0.18 + (upperLen - 0.36) * (c / 3);
            const uCross = makeMesh(`upper_crossbar_${c}`, makeRoundedBox(L.width - 0.40, 0.08, 0.10, 0.01, 1, 2.4), matDarkIron);
            uCross.position.set(0, -0.05, cz);
            upperDeckOffset.add(uCross);
        }

        // Hydraulic deck lift pistons bridging rear gantry posts -> upper deck underside
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * (L.halfW - 0.22);
            buildTelescopingPiston(
                `deck_lift_piston_${tag}`,
                chassisPivot, [px, L.rearDeckY + 0.18, rearPostZ + 0.12],
                upperDeckOffset, [px, -0.06, upperRearLocalZ + 0.12],
                [0.042, 0.026],
                { cylinder: matFrame, rod: matChrome },
                { maxStrokeRatio: 1.8 }
            );
        }
    } else {
        // Low side safety rails when operating in single-deck flatbed mode
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lowRail = makeMesh(`flatbed_side_rail_${tag}`, makeRoundedBox(0.06, 0.18, dropSpanLen - 0.12, 0.012, 2, 2.5), matFrame);
            lowRail.position.set(sgn * (L.halfW - 0.06), L.lowerDeckY + 0.20, dropMidZ);
            chassisPivot.add(lowRail);
        }
    }

    // --- 6. Articulated Rear Loading Ramp + Folding Extension + Hydraulic Actuators ---
    const rampPivot = markNamedPart(mountPivotAtLocal('ramp_pivot', chassisPivot, [0, L.rearDeckY + 0.02, -L.halfL + 0.06], {
        role: 'ramp_hinge', axes: ['x'], limitsDeg: { x: [-116, 4] }
    }));
    const rampAngleRad = -rampOpen * THREE.MathUtils.degToRad(112);
    const rampOffset = makeOffsetGroup(rampPivot, 'ramp_offset', { rot: [rampAngleRad, 0, 0] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rampTrack = makeMesh(`ramp_track_${tag}`, makeRecessedPanel(L.trackRunwayW, L.rampLen, 0.09, 0.045, 0.032, 0.008, { upAxis: '-z' }), matGalv);
        rampTrack.position.set(sgn * L.trackRunwayX, L.rampLen * 0.5, 0);
        const rampSideRib = makeMesh(`ramp_rib_${tag}`, makeRoundedBox(0.065, L.rampLen, 0.13, 0.01, 2, 2.4), matFrame);
        rampSideRib.position.set(sgn * (L.trackRunwayX + sgn * (L.trackRunwayW * 0.5 + 0.025)), L.rampLen * 0.5, 0);
        rampOffset.add(rampTrack, rampSideRib);
    }
    for (let r = 0; r < 4; r++) {
        const ry = 0.22 + (L.rampLen - 0.44) * (r / 3);
        const rung = makeMesh(`ramp_crossbar_${r}`, makeRoundedBox(L.trackRunwayX * 2 - L.trackRunwayW + 0.14, 0.075, 0.065, 0.008, 1, 2.4), matDarkIron);
        rung.position.set(0, ry, 0);
        rampOffset.add(rung);
    }

    // Folding ramp tip extension
    const rampExtPivot = markNamedPart(mountPivotAtLocal('ramp_ext_pivot', rampOffset, [0, L.rampLen, 0], {
        role: 'ramp_extension', axes: ['x'], limitsDeg: { x: [-20, 165] }
    }));
    const extFoldRad = (1.0 - rampOpen) * THREE.MathUtils.degToRad(145);
    const rampExtOffset = makeOffsetGroup(rampExtPivot, 'ramp_ext_offset', { rot: [extFoldRad, 0, 0] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tipPlate = makeMesh(`ramp_ext_plate_${tag}`, makeRoundedBox(L.trackRunwayW - 0.04, L.rampExtLen, 0.055, 0.008, 2, 2.5), matHazard);
        tipPlate.position.set(sgn * L.trackRunwayX, L.rampExtLen * 0.5, 0);
        rampExtOffset.add(tipPlate);
    }

    // Twin hydraulic ramp pistons (chassisPivot -> rampOffset local coords)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.halfW - 0.12);
        buildTelescopingPiston(
            `ramp_piston_${tag}`,
            chassisPivot, [px, L.rearDeckY - 0.12, -L.halfL + 0.68],
            rampOffset, [px, 0.62, 0.06],
            [0.036, 0.022],
            { cylinder: matDarkIron, rod: matChrome },
            { maxStrokeRatio: 2.3 }
        );
    }

    // --- 7. Sockets & Analytical Colliders ---
    addSocket('driver_seat', chassisPivot, [L.halfW + 0.42, L.lowerDeckY + 0.48, L.gooseneckRearZ - 0.58], [0, -Math.PI * 0.5, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.lowerDeckY + 0.09, dropMidZ + 0.95], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', chassisPivot, [0, L.rearDeckY + 0.08, rearMidZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (L.upperDeckEnabled && upperDeckOffset) {
        addSocket('cargo_slot_3', upperDeckOffset, [0, 0.06, -0.85], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
        addSocket('cargo_slot_4', upperDeckOffset, [0, 0.06, -3.65], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }
    addSocket('custom_hitch_kingpin', chassisPivot, [0, L.gooseneckY - 0.24, L.kingpinZ], [0, 0, 0], { provides: 'pipe_port', accepts: ['pipe_port'] });

    addCollider({
        name: 'col_trailer_lower', type: 'box', parentNode: chassisPivot,
        center: [0, 0.68, -0.45], halfExtents: [L.halfW, 0.64, L.halfL - 0.45], layer: 'vehicle'
    });
    addCollider({
        name: 'col_trailer_gooseneck', type: 'box', parentNode: chassisPivot,
        center: [0, L.gooseneckY + 0.22, gooseMidZ], halfExtents: [L.halfW, 0.44, L.gooseneckLen * 0.5], layer: 'vehicle'
    });
    if (L.upperDeckEnabled && upperDeckOffset) {
        addCollider({
            name: 'col_trailer_upper_deck', type: 'box', parentNode: upperDeckOffset,
            center: [0, 0.05, -2.25], halfExtents: [L.halfW - 0.06, 0.14, 2.85], layer: 'vehicle'
        });
    }
    addCollider({
        name: 'col_trailer_ramp', type: 'box', parentNode: rampOffset,
        center: [0, L.rampLen * 0.5, 0], halfExtents: [L.halfW - 0.10, L.rampLen * 0.5, 0.08], layer: 'vehicle'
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
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.kingpinZ - L.bogieCenterZ).toFixed(4))
        }
    });
}