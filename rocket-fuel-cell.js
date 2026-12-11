// Asset: rocket_fuel_cell | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi aerospace rocket fuel cell with recessed telemetry display, opaque emissive core_pivot, rear cryo-manifold, and toggleable exo-roll-cage.

export const meta = {
    id: 'rocket_fuel_cell',
    name: 'Rocket Fuel Cell',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'fuel_cell', 'powerup'],
    sceneTags: ['rocket', 'fuel', 'cell', 'scifi', 'energy', 'pickup', 'powerup', 'canister', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        fuelGrade: { type: 'select', group: 'style', default: 'cryo_cyan', options: ['cryo_cyan', 'plasma_amber', 'hyper_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chargeLevel: { type: 'number', group: 'proportion', default: 0.78, min: 0.35, max: 0.95, step: 0.05 },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.44, min: 0.36, max: 0.56, step: 0.04 },
        hasRollCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cryo-LOX Hero Cell',
            values: { fuelGrade: 'cryo_cyan', accentColor: '', chargeLevel: 0.78, bodyHeight: 0.44, hasRollCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Reserve Pod',
            values: { fuelGrade: 'cryo_cyan', accentColor: '', chargeLevel: 0.40, bodyHeight: 0.36, hasRollCage: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Heavy Hyper-Drive Cell',
            values: { fuelGrade: 'hyper_magenta', accentColor: '', chargeLevel: 0.95, bodyHeight: 0.56, hasRollCage: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Launchpad Night Charge',
            values: { fuelGrade: 'cryo_cyan', accentColor: '#00E5FF', chargeLevel: 0.85, bodyHeight: 0.44, hasRollCage: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Uncaged Plasma Canister',
            values: { fuelGrade: 'plasma_amber', accentColor: '#FF9E2C', chargeLevel: 0.65, bodyHeight: 0.48, hasRollCage: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['plasma_med_stim', 'orbital_repair_kit', 'cryo_thruster_core', 'launchpad_fuel_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, mountPivotAtLocal,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const fuelGrade = pick(options.fuelGrade, ['cryo_cyan', 'plasma_amber', 'hyper_magenta'], 'cryo_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chargeLevel = clamp(options.chargeLevel, 0.35, 0.95, 0.78);
    const bodyHeight = clamp(options.bodyHeight, 0.36, 0.56, 0.44);
    const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ fuelGrade, accentColor, chargeLevel, bodyHeight, hasRollCage, nightMode, scale: S });

    const rarityMap = { cryo_cyan: 'rare', plasma_amber: 'epic', hyper_magenta: 'legendary' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper',
        rarity: rarityMap[fuelGrade] || 'rare'
    });

    const PALETTES = {
        cryo_cyan: { hull: '#E6EDF5', accent: '#FF6B2B', fuel: '#00E5FF', hardware: '#B8C4D0', code: 'LOX-9' },
        plasma_amber: { hull: '#DCE2EA', accent: '#C93B4B', fuel: '#FF9E2C', hardware: '#D4A24C', code: 'PLS-4' },
        hyper_magenta: { hull: '#CED6E2', accent: '#2F6FD6', fuel: '#FF3B6B', hardware: '#D4A24C', code: 'HYP-X' }
    };
    const pal = PALETTES[fuelGrade] || PALETTES.cryo_cyan;
    const fuelHex = resolveHex(accentColor, pal.fuel);

    const bodyHVal = bodyHeight * S;
    const baseHVal = 0.072 * S;
    const capHVal = 0.076 * S;
    const chamberHVal = Math.max(0.18 * S, bodyHVal - baseHVal - capHVal);
    const chamberY1Val = baseHVal + chamberHVal;
    const couplerBaseYVal = chamberY1Val + capHVal;
    const couplerTopYVal = couplerBaseYVal + 0.052 * S;

    const L = strictLayout({
        S,
        bodyH: bodyHVal,
        baseH: baseHVal,
        capH: capHVal,
        chamberH: chamberHVal,
        chamberY0: baseHVal,
        chamberY1: chamberY1Val,
        coreCenterY: baseHVal + chamberHVal * 0.5,
        rBase: 0.132 * S,
        rFlange: 0.126 * S,
        rGlassOuter: 0.104 * S,
        rGlassInner: 0.094 * S,
        rFuel: 0.084 * S,
        rRod: 0.018 * S,
        rCap: 0.118 * S,
        rCoupler: 0.036 * S,
        rCage: 0.140 * S,
        couplerBaseY: couplerBaseYVal,
        couplerTopY: couplerTopYVal,
        totalH: couplerTopYVal
    });

    const matHull = makeMat('mat_cell_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matFrame = makeMat('mat_cell_frame', 'secondary_trim', {
        color: '#3A414A', roughness: 0.54, metalness: 0.44, hdrMetalness: 0.78
    });
    const matAccent = makeMat('mat_cell_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.46, metalness: 0.05
    });
    const matRubber = makeMat('mat_cell_rubber', 'cloth_accent', {
        color: '#282D35', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matHardware = makeMat('mat_cell_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_cell_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matFuel = makeMat('mat_cell_fuel', 'emissive_core', {
        color: fuelHex, roughness: 0.14, metalness: 0.05,
        emissive: fuelHex, emissiveIntensity: nightMode ? 1.50 : 0.42,
        dayEmissive: fuelHex, dayEmissiveIntensity: 0.42, nightEmissive: fuelHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matDecalFront = makeCanvasDecal('mat_cell_telemetry', (ctx, w, h) => {
        ctx.fillStyle = '#121923';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = fuelHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);

        ctx.fillStyle = '#E8F2FC';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(pal.code, w * 0.5, 92, w - 56);

        ctx.fillStyle = pal.accent;
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('ROCKET CELL', w * 0.5, 138, w - 56);

        const bars = 6;
        const activeBars = Math.max(1, Math.round(chargeLevel * bars));
        const barW = w - 108;
        const barH = 30;
        for (let i = 0; i < bars; i++) {
            const by = h - 110 - i * 44;
            ctx.fillStyle = i < activeBars ? fuelHex : '#263242';
            ctx.fillRect(54, by, barW, barH);
        }

        ctx.fillStyle = '#9FB3C8';
        ctx.font = 'bold 34px monospace';
        ctx.fillText(`${Math.round(chargeLevel * 100)}%`, w * 0.5, h - 38, w - 56);
    }, {
        size: 512, roughness: 0.18, metalness: 0.05, transparent: false,
        emissive: fuelHex, emissiveIntensity: nightMode ? 0.65 : 0.18,
        dayEmissive: fuelHex, dayEmissiveIntensity: 0.18, nightEmissive: fuelHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    const matDecalBack = makeCanvasDecal('mat_cell_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#232931';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(16, 16, w - 32, 62);
        ctx.fillStyle = '#12161C';
        ctx.font = 'bold 38px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PRESSURIZED', w * 0.5, 60, w - 48);

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 120);
        ctx.lineTo(w * 0.78, 310);
        ctx.lineTo(w * 0.22, 310);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 124px sans-serif';
        ctx.fillText('!', w * 0.5, 286, 120);

        ctx.fillStyle = '#C8D4E3';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('4200 PSI', w * 0.5, 386, w - 48);
        ctx.fillText('VENT CLEAR', w * 0.5, 442, w - 48);
    }, { size: 512, roughness: 0.45, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.fuelGrade] || PALETTES.cryo_cyan;
        const fHex = rHex(applied.accentColor, p.fuel);
        if (matByName.mat_cell_hull) matByName.mat_cell_hull.color.set(p.hull);
        if (matByName.mat_cell_accent) matByName.mat_cell_accent.color.set(p.accent);
        if (matByName.mat_cell_hardware) matByName.mat_cell_hardware.color.set(p.hardware);
        if (matByName.mat_cell_fuel) {
            matByName.mat_cell_fuel.color.set(fHex);
            setDayEmissive(matByName.mat_cell_fuel, fHex, 0.42);
            setNightEmissive(matByName.mat_cell_fuel, fHex, 1.50);
        }
        if (matByName.mat_cell_telemetry) {
            setDayEmissive(matByName.mat_cell_telemetry, fHex, 0.18);
            setNightEmissive(matByName.mat_cell_telemetry, fHex, 0.65);
        }
    });

    const basePlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase * 0.90, 0], [L.rBase, 0.014 * S], [L.rBase, 0.036 * S],
        [L.rFlange, 0.046 * S], [L.rFlange, L.baseH], [0, L.baseH]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('fuel_base_plinth', basePlinthGeo, matFrame)));
    basePlinthGeo.dispose();

    const baseSkirtGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rFlange * 0.94, 0.032 * S], [L.rBase * 1.03, 0.036 * S],
        [L.rBase * 1.03, 0.062 * S], [L.rFlange * 0.98, 0.068 * S], [L.rFlange * 0.94, 0.068 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('fuel_base_armor_ring', baseSkirtGeo, matHull)));
    baseSkirtGeo.dispose();

    const footGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.044 * S, 0.007 * S, 2, 2.3);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const foot = makeMesh(`fuel_foot_pad_${i + 1}`, footGeo, matRubber);
        foot.position.set(Math.cos(ang) * (L.rBase * 0.84), 0.011 * S, Math.sin(ang) * (L.rBase * 0.84));
        foot.rotation.y = -ang;
        animGroup.add(foot);
    }
    footGeo.dispose();

    const glassGeo = makeLatheProfile([
        [L.rGlassInner, L.chamberY0 - 0.008 * S], [L.rGlassOuter, L.chamberY0 - 0.008 * S],
        [L.rGlassOuter, L.chamberY1 + 0.008 * S], [L.rGlassInner, L.chamberY1 + 0.008 * S],
        [L.rGlassInner, L.chamberY0 - 0.008 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('fuel_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y' }
    });

    const liqBotLocal = -L.chamberH * 0.5 + 0.014 * S;
    const liqTopLocal = liqBotLocal + (L.chamberH - 0.028 * S) * chargeLevel;
    const liqGeo = makeLatheProfile([
        [0, liqBotLocal], [L.rFuel * 0.94, liqBotLocal], [L.rFuel, liqBotLocal + 0.012 * S],
        [L.rFuel, liqTopLocal - 0.008 * S], [L.rFuel * 0.90, liqTopLocal], [0, liqTopLocal]
    ], 18);
    corePivot.add(markNamedPart(makeMesh('fuel_inner_liquid', liqGeo, matFuel, false)));
    liqGeo.dispose();

    const coreRodGeo = makeLatheProfile([
        [0, -L.chamberH * 0.5 - 0.006 * S], [L.rRod, -L.chamberH * 0.5 - 0.006 * S],
        [L.rRod, L.chamberH * 0.5 + 0.006 * S], [0, L.chamberH * 0.5 + 0.006 * S]
    ], 12);
    corePivot.add(markNamedPart(makeMesh('fuel_core_rod', coreRodGeo, matHardware)));
    coreRodGeo.dispose();

    const helixPts = [];
    const helixTurns = 2.5;
    const helixSegs = 22;
    const rHelix = L.rFuel + 0.004 * S;
    for (let i = 0; i <= helixSegs; i++) {
        const u = i / helixSegs;
        const a = u * Math.PI * 2 * helixTurns;
        const y = -L.chamberH * 0.42 + u * (L.chamberH * 0.84);
        helixPts.push([Math.cos(a) * rHelix, y, Math.sin(a) * rHelix]);
    }
    const helixGeo = makeTaperedTube(helixPts, 0.0045 * S, 24, 6, { profile: 'round' });
    corePivot.add(makeMesh('fuel_core_helix', helixGeo, matHardware, false));
    helixGeo.dispose();

    const baffleGeo = makeLatheProfile([
        [L.rRod * 0.9, -0.005 * S], [L.rFuel * 1.03, -0.005 * S],
        [L.rFuel * 1.03, 0.005 * S], [L.rRod * 0.9, 0.005 * S]
    ], 14);
    for (const [idx, yFrac] of [-0.26, 0.26].entries()) {
        const baffle = makeMesh(`fuel_core_baffle_${idx + 1}`, baffleGeo, matFrame, false);
        baffle.position.y = L.chamberH * yFrac;
        corePivot.add(baffle);
    }
    baffleGeo.dispose();

    const topFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.chamberY1], [L.rFlange, L.chamberY1], [L.rFlange * 1.03, L.chamberY1 + 0.022 * S],
        [L.rFlange * 1.03, L.chamberY1 + 0.036 * S], [L.rCap, L.chamberY1 + 0.044 * S], [0, L.chamberY1 + 0.044 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('fuel_top_flange', topFlangeGeo, matHull)));
    topFlangeGeo.dispose();

    const topDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.chamberY1 + 0.038 * S], [L.rCap * 0.96, L.chamberY1 + 0.038 * S],
        [L.rCap * 0.78, L.chamberY1 + L.capH * 0.84], [L.rCoupler * 1.45, L.couplerBaseY],
        [0, L.couplerBaseY]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('fuel_top_dome', topDomeGeo, matFrame)));
    topDomeGeo.dispose();

    const stripeBandGeo = makeLatheProfile([
        [L.rCap * 0.88, L.chamberY1 + 0.044 * S], [L.rCap * 0.97, L.chamberY1 + 0.044 * S],
        [L.rCap * 0.91, L.chamberY1 + 0.060 * S], [L.rCap * 0.84, L.chamberY1 + 0.060 * S]
    ], 16);
    animGroup.add(makeMesh('fuel_top_accent_band', stripeBandGeo, matAccent));
    stripeBandGeo.dispose();

    const couplerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.couplerBaseY - 0.008 * S], [L.rCoupler * 1.15, L.couplerBaseY - 0.008 * S],
        [L.rCoupler * 1.15, L.couplerBaseY + 0.018 * S], [L.rCoupler * 0.92, L.couplerBaseY + 0.022 * S],
        [L.rCoupler * 0.92, L.couplerTopY - 0.008 * S], [L.rCoupler * 1.08, L.couplerTopY - 0.004 * S],
        [L.rCoupler * 1.08, L.couplerTopY], [0, L.couplerTopY]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('fuel_coupler_nozzle', couplerGeo, matHardware)));
    couplerGeo.dispose();

    const couplerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCoupler * 1.10, L.couplerBaseY + 0.012 * S], [L.rCoupler * 1.38, L.couplerBaseY + 0.016 * S],
        [L.rCoupler * 1.38, L.couplerBaseY + 0.032 * S], [L.rCoupler * 1.10, L.couplerBaseY + 0.034 * S]
    ], 12));
    animGroup.add(makeMesh('fuel_coupler_collar', couplerCollarGeo, matAccent));
    couplerCollarGeo.dispose();

    const frontSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.chamberH + 0.024 * S, 0.024 * S, 0.006 * S, 2, 2.3));
    const frontSpine = makeMesh('fuel_front_spine', frontSpineGeo, matHull);
    frontSpine.position.set(0, L.coreCenterY, L.rGlassOuter + 0.014 * S);
    animGroup.add(markNamedPart(frontSpine));
    frontSpineGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.088 * S, 0.104 * S, 0.020 * S, 0.010 * S, 0.006 * S, 0.003 * S, { face: '+z' }));
    const telemetryBezel = makeMesh('fuel_telemetry_bezel', bezelGeo, matFrame);
    telemetryBezel.position.set(0, L.coreCenterY, L.rGlassOuter + 0.026 * S);
    animGroup.add(markNamedPart(telemetryBezel));
    bezelGeo.dispose();

    const screenPlateGeo = makeRoundedBox(0.066 * S, 0.082 * S, 0.006 * S, 0.002 * S, 1, 2.2);
    const screenPlate = makeMesh('fuel_screen_plate', screenPlateGeo, matRubber);
    screenPlate.position.set(0, L.coreCenterY, L.rGlassOuter + 0.031 * S);
    animGroup.add(screenPlate);
    screenPlateGeo.dispose();

    mountSurfaceDecal('fuel_telemetry_decal', screenPlate, matDecalFront, [0.062 * S, 0.078 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const backSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, L.chamberH + 0.024 * S, 0.024 * S, 0.006 * S, 2, 2.3));
    const backSpine = makeMesh('fuel_back_spine', backSpineGeo, matFrame);
    backSpine.position.set(0, L.coreCenterY, -(L.rGlassOuter + 0.014 * S));
    animGroup.add(markNamedPart(backSpine));
    backSpineGeo.dispose();

    mountSurfaceDecal('fuel_back_decal', backSpine, matDecalBack, [0.064 * S, 0.078 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    for (const [sideIdx, sgn] of [-1, 1].entries()) {
        const tag = sgn < 0 ? 'r' : 'l';
        const pipePts = [
            [sgn * 0.048 * S, L.baseH - 0.012 * S, -(L.rBase * 0.72)],
            [sgn * 0.056 * S, L.chamberY0 + 0.018 * S, -(L.rGlassOuter + 0.028 * S)],
            [sgn * 0.056 * S, L.chamberY1 - 0.018 * S, -(L.rGlassOuter + 0.028 * S)],
            [sgn * 0.044 * S, L.chamberY1 + 0.036 * S, -(L.rCap * 0.76)]
        ];
        const pipeGeo = makeTaperedTube(pipePts, 0.009 * S, 12, 8, { profile: 'round' });
        animGroup.add(makeMesh(`fuel_back_pipe_${tag}`, pipeGeo, matHardware));
        pipeGeo.dispose();

        const sideRailGeo = makeRoundedBox(0.018 * S, L.chamberH + 0.020 * S, 0.028 * S, 0.005 * S, 2, 2.3);
        const sideRail = makeMesh(`fuel_side_rail_${tag}`, sideRailGeo, matFrame);
        sideRail.position.set(sgn * (L.rGlassOuter + 0.011 * S), L.coreCenterY, 0);
        animGroup.add(sideRail);
        sideRailGeo.dispose();

        const finGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.042 * S, 0.004 * S, 1, 2.3);
        for (let f = 0; f < 3; f++) {
            const fin = makeMesh(`fuel_heatsink_${tag}_${f + 1}`, finGeo, f === 1 ? matAccent : matHull);
            fin.position.set(sgn * (L.rGlassOuter + 0.019 * S), L.coreCenterY + (f - 1) * 0.034 * S, 0);
            animGroup.add(fin);
        }
        finGeo.dispose();
        void sideIdx;
    }

    const boltGeo = makeLatheProfile([
        [0, 0], [0.010 * S, 0], [0.010 * S, 0.008 * S], [0.007 * S, 0.011 * S], [0, 0.011 * S]
    ], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const cx = Math.cos(ang), sz = Math.sin(ang);
        const botBolt = makeMesh(`fuel_bolt_bot_${i + 1}`, boltGeo, matHardware);
        botBolt.position.set(cx * (L.rBase * 0.98), 0.049 * S, sz * (L.rBase * 0.98));
        botBolt.rotation.z = -Math.PI * 0.5;
        botBolt.rotation.y = -ang;
        animGroup.add(botBolt);

        const topBolt = makeMesh(`fuel_bolt_top_${i + 1}`, boltGeo, matHardware);
        topBolt.position.set(cx * (L.rFlange * 0.98), L.chamberY1 + 0.029 * S, sz * (L.rFlange * 0.98));
        topBolt.rotation.z = -Math.PI * 0.5;
        topBolt.rotation.y = -ang;
        animGroup.add(topBolt);
    }
    boltGeo.dispose();

    if (hasRollCage) {
        const bumperGeo = makeRoundedBox(0.024 * S, 0.056 * S, 0.024 * S, 0.007 * S, 2, 2.3);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const strutPts = [
                [c * (L.rFlange * 0.88), L.baseH - 0.016 * S, s * (L.rFlange * 0.88)],
                [c * L.rCage, L.chamberY0 + 0.016 * S, s * L.rCage],
                [c * L.rCage, L.chamberY1 - 0.016 * S, s * L.rCage],
                [c * (L.rCap * 0.86), L.chamberY1 + 0.038 * S, s * (L.rCap * 0.86)]
            ];
            const strutGeo = makeTaperedTube(strutPts, 0.010 * S, 12, 8, { profile: 'round' });
            animGroup.add(markNamedPart(makeMesh(`fuel_cage_strut_${i + 1}`, strutGeo, matHardware)));
            strutGeo.dispose();

            const bumper = makeMesh(`fuel_cage_bumper_${i + 1}`, bumperGeo, matRubber);
            bumper.position.set(c * L.rCage, L.coreCenterY, s * L.rCage);
            bumper.rotation.y = -ang;
            animGroup.add(bumper);
        }
        bumperGeo.dispose();

        const bailPts = [
            [-L.rCap * 0.72, L.chamberY1 + 0.036 * S, 0],
            [-L.rCap * 0.78, L.couplerTopY + 0.026 * S, 0],
            [-L.rCap * 0.42, L.couplerTopY + 0.056 * S, 0],
            [0, L.couplerTopY + 0.062 * S, 0],
            [L.rCap * 0.42, L.couplerTopY + 0.056 * S, 0],
            [L.rCap * 0.78, L.couplerTopY + 0.026 * S, 0],
            [L.rCap * 0.72, L.chamberY1 + 0.036 * S, 0]
        ];
        const bailGeo = makeTaperedTube(bailPts, 0.011 * S, 18, 8, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('fuel_carry_bail', bailGeo, matFrame)));
        bailGeo.dispose();

        const gripGeo = makeRoundedBox(0.082 * S, 0.028 * S, 0.028 * S, 0.010 * S, 2, 2.3);
        const gripMesh = makeMesh('fuel_bail_grip', gripGeo, matRubber);
        gripMesh.position.set(0, L.couplerTopY + 0.061 * S, 0);
        animGroup.add(markNamedPart(gripMesh));
        gripGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coreCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('custom_fuel_port', animGroup, [0, L.couplerTopY, 0], [0, 0, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addAutoCollider(animGroup, { name: 'col_fuel_cell_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}