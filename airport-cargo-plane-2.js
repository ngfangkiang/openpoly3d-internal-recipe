// Asset: airport_cargo_plane | Pack: airport_port | OpenPoly3D V1.0 Recipe
// High-wing turboprop airport cargo plane with articulated rear ramp, hydraulic pistons, and tricycle landing gear.
export const meta = {
    id: 'airport_cargo_plane',
    name: 'Airport Cargo Plane',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'flyable_aircraft', 'openable_cargo_ramp', 'spinning_propellers'],
    sceneTags: ['aircraft', 'cargo_plane', 'airport', 'aviation', 'freight', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'express_freight', options: ['express_freight', 'arctic_airlift', 'tactical_charter'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 11.2, min: 9.6, max: 12.8, step: 0.8 },
        engineCount: { type: 'select', group: 'structure', default: 'quad_turboprop', options: ['twin_turboprop', 'quad_turboprop'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Express Freight Quad', values: { colorway: 'express_freight', accentColor: '', wingSpan: 11.2, engineCount: 'quad_turboprop', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Twin Airlift', values: { colorway: 'arctic_airlift', accentColor: '', wingSpan: 9.6, engineCount: 'twin_turboprop', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Heavy Ramp Open', values: { colorway: 'express_freight', accentColor: '', wingSpan: 12.8, engineCount: 'quad_turboprop', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Charter Ops', values: { colorway: 'tactical_charter', accentColor: '#00E5FF', wingSpan: 11.2, engineCount: 'quad_turboprop', openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Arctic Twin Loading', values: { colorway: 'arctic_airlift', accentColor: '#FF9E2C', wingSpan: 10.4, engineCount: 'twin_turboprop', openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['airport_baggage_tractor', 'airport_cargo_loader', 'airport_control_tower', 'airport_fuel_tanker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeBeveledExtrude, bakeConvexEdgeHighlight, buildVehicleWheel, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['express_freight', 'arctic_airlift', 'tactical_charter'], 'express_freight');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanRaw = clamp(options.wingSpan, 9.6, 12.8, 11.2);
    const engineCount = pick(options.engineCount, ['twin_turboprop', 'quad_turboprop'], 'quad_turboprop');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan: wingSpanRaw, engineCount, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        express_freight: { body: '#EEF3F8', belly: '#3A4656', stripe: '#E86A17', tail: '#1F4E8C', trim: '#252B34', metal: '#B8C4D0', light: '#FF9E2C', code: 'SKYFREIGHT 04', reg: 'RD-408' },
        arctic_airlift: { body: '#F4F7FA', belly: '#435060', stripe: '#D63838', tail: '#C93B4B', trim: '#242A32', metal: '#C2CDD8', light: '#FF9E2C', code: 'ARCTIC AIR 72', reg: 'RD-720' },
        tactical_charter: { body: '#6D7782', belly: '#39414A', stripe: '#D4A24C', tail: '#333C46', trim: '#1E232A', metal: '#9AA6B4', light: '#00E5FF', code: 'CHARTER 09', reg: 'RD-904' }
    };
    const pal = PALETTES[colorway] || PALETTES.express_freight;
    const accentHex = resolveHex(accentColor, pal.stripe);
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        wingSpan: wingSpanRaw * S,
        halfSpan: wingSpanRaw * 0.5 * S,
        fuselageLen: 10.4 * S,
        fuselageHalfW: 1.12 * S,
        fuselageY: 1.72 * S,
        bellyY: 0.78 * S,
        crownY: 2.66 * S,
        wingY: 2.52 * S,
        wingRootZ: 0.42 * S,
        rNoseWheel: 0.32 * S,
        noseTireW: 0.20 * S,
        rMainWheel: 0.42 * S,
        mainTireW: 0.28 * S,
        noseGearZ: 3.45 * S,
        mainGearZ: -0.25 * S,
        mainGearX: 1.48 * S,
        sponsonX: 1.14 * S,
        rampHingeZ: -2.48 * S,
        rampLen: 1.62 * S,
        rampW: 1.32 * S,
        finBaseY: 2.48 * S,
        finTopY: 4.78 * S,
        hStabY: 2.74 * S,
        isQuad: engineCount === 'quad_turboprop'
    });

    const matBody = makeMat('mat_plane_body', 'primary_surface', { color: pal.body, roughness: 0.28, metalness: 0.16, hdrClearcoat: 0.72, microKind: 'panel_lines' });
    const matBelly = makeMat('mat_plane_belly', 'secondary_trim', { color: pal.belly, roughness: 0.42, metalness: 0.22, microKind: 'panel_lines' });
    const matTail = makeMat('mat_plane_tail', 'primary_surface', { color: pal.tail, roughness: 0.26, metalness: 0.18, hdrClearcoat: 0.68 });
    const matAccent = makeMat('mat_plane_accent', 'cloth_accent', { color: accentHex, roughness: 0.32, metalness: 0.14 });
    const matTrim = makeMat('mat_plane_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'panel_lines' });
    const matMetal = makeMat('mat_plane_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matChrome = makeMat('mat_plane_chrome', 'metal_hardware', { color: '#DDE5EE', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matTire = makeMat('mat_plane_tire', 'secondary_trim', { color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_plane_rim', 'metal_hardware', { color: '#C6D0DA', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_plane_rotor', 'metal_hardware', { color: '#646D78', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_plane_glass', 'glass_clear', { color: '#7BC8EE', roughness: 0.08, metalness: 0.20, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matLandingLight = makeMat('mat_landing_light', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.04,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.28, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matNavRed = makeMat('mat_nav_red', 'emissive_core', {
        color: '#FF3344', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3344', emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#FF3344', dayEmissiveIntensity: 0.30, nightEmissive: '#FF3344', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_nav_green', 'emissive_core', {
        color: '#22E57A', roughness: 0.14, metalness: 0.05,
        emissive: '#22E57A', emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#22E57A', dayEmissiveIntensity: 0.30, nightEmissive: '#22E57A', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matCabinGlow = makeMat('mat_cabin_glow', 'emissive_core', {
        color: lightHex, roughness: 0.16, metalness: 0.04,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.4 : 0.25,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.25, nightEmissive: lightHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const decalLivery = makeCanvasDecal('decal_fuselage_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.tail;
        ctx.fillRect(0, h * 0.56, w, h * 0.16);
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, h * 0.72, w, h * 0.11);
        ctx.fillStyle = '#1E2530';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.32, w * 0.88);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.08 });

    const decalTail = makeCanvasDecal('decal_tail_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.78);
        ctx.lineTo(w * 0.56, h * 0.22);
        ctx.lineTo(w * 0.84, h * 0.22);
        ctx.lineTo(w * 0.46, h * 0.78);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.46, h * 0.78);
        ctx.lineTo(w * 0.74, h * 0.38);
        ctx.lineTo(w * 0.90, h * 0.38);
        ctx.lineTo(w * 0.62, h * 0.78);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.08 });

    const decalWingReg = makeCanvasDecal('decal_wing_reg', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#202630';
        ctx.font = 'bold 88px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.reg, w * 0.5, h * 0.5, w * 0.86);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.express_freight;
        const ax = rHex(applied.accentColor, p.stripe);
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_plane_body) matByName.mat_plane_body.color.set(p.body);
        if (matByName.mat_plane_belly) matByName.mat_plane_belly.color.set(p.belly);
        if (matByName.mat_plane_tail) matByName.mat_plane_tail.color.set(p.tail);
        if (matByName.mat_plane_accent) matByName.mat_plane_accent.color.set(ax);
        if (matByName.mat_plane_metal) matByName.mat_plane_metal.color.set(p.metal);
        if (matByName.mat_cabin_glow) {
            matByName.mat_cabin_glow.color.set(lx);
            setDayEmissive(matByName.mat_cabin_glow, lx, 0.25);
            setNightEmissive(matByName.mat_cabin_glow, lx, 1.4);
        }
    });

    const makeFuselageProfile = (hw, hh, flatRatio = 0.72) => {
        const pts = [];
        const segs = 16;
        for (let i = 0; i < segs; i++) {
            const ang = (i / segs) * Math.PI * 2;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const x = Math.sign(c) * Math.pow(Math.abs(c), 0.78) * hw;
            let y = Math.sign(s) * Math.pow(Math.abs(s), 0.82) * hh;
            if (y < -hh * flatRatio) y = -hh * flatRatio;
            pts.push([x, y]);
        }
        return pts;
    };

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-12, 12], y: [-15, 15], z: [-18, 18] }
    }));

    const fusePts = [
        [0, L.fuselageY + 0.56 * S, -5.05 * S],
        [0, L.fuselageY + 0.36 * S, -3.95 * S],
        [0, L.fuselageY + 0.14 * S, -2.55 * S],
        [0, L.fuselageY, -1.20 * S],
        [0, L.fuselageY, 1.95 * S],
        [0, L.fuselageY - 0.06 * S, 3.35 * S],
        [0, L.fuselageY - 0.24 * S, 4.32 * S]
    ];
    const fuseStations = [
        { t: 0.00, profile: makeFuselageProfile(0.24 * S, 0.26 * S, 0.85) },
        { t: 0.14, profile: makeFuselageProfile(0.62 * S, 0.58 * S, 0.80) },
        { t: 0.30, profile: makeFuselageProfile(0.98 * S, 0.88 * S, 0.76) },
        { t: 0.45, profile: makeFuselageProfile(L.fuselageHalfW, 0.98 * S, 0.74) },
        { t: 0.74, profile: makeFuselageProfile(L.fuselageHalfW, 0.98 * S, 0.74) },
        { t: 0.89, profile: makeFuselageProfile(0.94 * S, 0.84 * S, 0.76) },
        { t: 1.00, profile: makeFuselageProfile(0.54 * S, 0.50 * S, 0.82) }
    ];
    const fuseGeo = makeLoftSurface(fusePts, fuseStations, { tubularSeg: 18, radialSeg: 16, closed: true, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    const fuselageMesh = markNamedPart(makeMesh('fuselage_hull', fuseGeo, matBody));
    fuselagePivot.add(fuselageMesh);
    fuseGeo.dispose();

    const radomeGeo = makeLatheProfile([
        [0, 0], [0.55 * S, 0.02 * S], [0.52 * S, 0.22 * S],
        [0.42 * S, 0.48 * S], [0.24 * S, 0.76 * S], [0.08 * S, 0.90 * S], [0, 0.94 * S]
    ], 14);
    radomeGeo.rotateX(Math.PI * 0.5);
    const radomeMesh = makeMesh('nose_radome', radomeGeo, matTrim);
    radomeMesh.position.set(0, L.fuselageY - 0.25 * S, 4.28 * S);
    fuselagePivot.add(radomeMesh);
    radomeGeo.dispose();

    const bellyFairing = makeMesh('belly_keel_plate', bakeConvexEdgeHighlight(makeRoundedBox(1.56 * S, 0.22 * S, 5.25 * S, 0.06 * S, 2, 2.4)), matBelly);
    bellyFairing.position.set(0, L.bellyY + 0.14 * S, 0.45 * S);
    fuselagePivot.add(bellyFairing);

    const wingBoxFairing = makeMesh('wing_center_box', bakeConvexEdgeHighlight(makeRoundedBox(2.28 * S, 0.44 * S, 2.55 * S, 0.09 * S, 2, 2.4)), matBody);
    wingBoxFairing.position.set(0, L.wingY - 0.06 * S, L.wingRootZ);
    fuselagePivot.add(wingBoxFairing);

    const cockpitFrame = makeMesh('cockpit_window_frame', makeRoundedBox(1.52 * S, 0.52 * S, 1.05 * S, 0.08 * S, 2, 2.3), matTrim);
    cockpitFrame.position.set(0, L.fuselageY + 0.30 * S, 3.44 * S);
    cockpitFrame.rotation.x = 0.26;
    const cockpitDash = makeMesh('cockpit_glare_shield', makeRoundedBox(1.26 * S, 0.14 * S, 0.56 * S, 0.03 * S, 1, 2.5), matTrim);
    cockpitDash.position.set(0, L.fuselageY + 0.16 * S, 3.52 * S);
    const cockpitMfd = makeMesh('cockpit_mfd_strip', makeRoundedBox(0.92 * S, 0.07 * S, 0.05 * S, 0.01 * S, 1, 2.5), matCabinGlow, false);
    cockpitMfd.position.set(0, L.fuselageY + 0.20 * S, 3.44 * S);
    const cockpitGlass = makeMesh('cockpit_windshield_glass', makeRoundedBox(1.44 * S, 0.42 * S, 0.96 * S, 0.07 * S, 2, 2.3), matGlass, false);
    cockpitGlass.position.set(0, L.fuselageY + 0.31 * S, 3.48 * S);
    cockpitGlass.rotation.x = 0.26;
    const centerMullion = makeMesh('cockpit_center_mullion', makeRoundedBox(0.065 * S, 0.44 * S, 0.12 * S, 0.015 * S, 1, 2.4), matTrim);
    centerMullion.position.set(0, L.fuselageY + 0.30 * S, 3.92 * S);
    centerMullion.rotation.x = 0.26;
    fuselagePivot.add(cockpitFrame, cockpitDash, cockpitMfd, cockpitGlass, centerMullion);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const seat = makeMesh(`pilot_seat_${tag}`, makeRoundedBox(0.32 * S, 0.38 * S, 0.26 * S, 0.04 * S, 1, 2.4), matBelly);
        seat.position.set(sgn * 0.34 * S, L.fuselageY + 0.18 * S, 3.16 * S);
        const sideMullion = makeMesh(`cockpit_side_mullion_${tag}`, makeRoundedBox(0.06 * S, 0.42 * S, 0.08 * S, 0.012 * S, 1, 2.4), matTrim);
        sideMullion.position.set(sgn * 0.64 * S, L.fuselageY + 0.30 * S, 3.74 * S);
        sideMullion.rotation.set(0.24, sgn * 0.38, 0);
        fuselagePivot.add(seat, sideMullion);
    }

    const cargoBayAlcove = makeMesh('rear_cargo_bay_alcove', makeRecessedPanel(L.rampW + 0.18 * S, 1.06 * S, 0.42 * S, 0.11 * S, 0.34 * S, 0.02 * S), matTrim);
    cargoBayAlcove.rotation.y = Math.PI;
    cargoBayAlcove.position.set(0, L.bellyY + 0.68 * S, L.rampHingeZ - 0.14 * S);
    const cargoBayLight = makeMesh('cargo_bay_worklight', makeRoundedBox(0.42 * S, 0.06 * S, 0.10 * S, 0.012 * S, 1, 2.5), matCabinGlow, false);
    cargoBayLight.position.set(0, L.bellyY + 1.12 * S, L.rampHingeZ - 0.18 * S);
    fuselagePivot.add(cargoBayAlcove, cargoBayLight);

    const cargoRampPivot = markNamedPart(mountPivotAtLocal('cargo_ramp_pivot', fuselagePivot, [0, L.bellyY + 0.14 * S, L.rampHingeZ], {
        role: 'cargo_ramp', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 38] }, defaultOpenRatio: openAmount
    }));
    const rampOpenRad = openAmount * (34 * Math.PI / 180);
    const cargoRampOffset = makeOffsetGroup(cargoRampPivot, 'cargo_ramp_offset', { rot: [rampOpenRad, 0, 0] });

    const rampDeck = makeMesh('cargo_ramp_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.rampW, 0.13 * S, L.rampLen, 0.03 * S, 2, 2.4)), matBelly);
    rampDeck.position.set(0, 0.01 * S, -L.rampLen * 0.5);
    const rampTip = makeMesh('cargo_ramp_toe', makeRoundedBox(L.rampW * 0.96, 0.065 * S, 0.24 * S, 0.016 * S, 1, 2.4), matAccent);
    rampTip.position.set(0, -0.02 * S, -L.rampLen - 0.08 * S);
    cargoRampOffset.add(rampDeck, rampTip);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`ramp_roller_rail_${tag}`, makeRoundedBox(0.12 * S, 0.045 * S, L.rampLen * 0.88, 0.01 * S, 1, 2.5), matMetal);
        rail.position.set(sgn * 0.38 * S, 0.085 * S, -L.rampLen * 0.5);
        const curb = makeMesh(`ramp_side_curb_${tag}`, makeRoundedBox(0.08 * S, 0.18 * S, L.rampLen * 0.92, 0.015 * S, 1, 2.4), matTrim);
        curb.position.set(sgn * (L.rampW * 0.5 - 0.04 * S), 0.12 * S, -L.rampLen * 0.48);
        cargoRampOffset.add(rail, curb);

        buildTelescopingPiston(
            `ramp_piston_${tag}`,
            fuselagePivot, [sgn * (L.rampW * 0.5 - 0.05 * S), L.bellyY + 0.92 * S, L.rampHingeZ - 0.06 * S],
            cargoRampOffset, [sgn * (L.rampW * 0.5 - 0.05 * S), 0.16 * S, -0.78 * S],
            [0.038 * S, 0.022 * S],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 2.3 }
        );
    }

    const propBladeGeo = makeLoftSurface(
        [[0, 0.06 * S, 0], [0, 0.42 * S, 0], [0, 0.84 * S, 0]],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.038 * S, chord: 0.12 * S, twistDeg: 18 },
            { t: 0.5, profile: 'airfoil', thickness: 0.026 * S, chord: 0.16 * S, twistDeg: 28 },
            { t: 1.0, profile: 'airfoil', thickness: 0.012 * S, chord: 0.09 * S, twistDeg: 38 }
        ],
        { tubularSeg: 8, radialSeg: 8, closed: true, normalHint: [0, 0, 1], binormalHint: [1, 0, 0] }
    );
    const nacelleGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0.02 * S], [0.24 * S, 0.35 * S], [0.33 * S, 1.05 * S],
        [0.34 * S, 1.72 * S], [0.28 * S, 2.02 * S], [0, 2.04 * S]
    ], 12);
    nacelleGeo.rotateX(Math.PI * 0.5);
    const spinnerGeo = makeLatheProfile([
        [0, 0], [0.21 * S, 0.02 * S], [0.17 * S, 0.22 * S], [0.08 * S, 0.40 * S], [0, 0.46 * S]
    ], 10);
    spinnerGeo.rotateX(Math.PI * 0.5);

    const enginePositionsX = L.isQuad
        ? [2.35 * S, Math.min(L.halfSpan - 1.32 * S, 4.05 * S)]
        : [2.42 * S];

    let thrusterIdx = 1;
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const wingPts = [
            [sgn * 0.82 * S, L.wingY, L.wingRootZ],
            [sgn * (L.halfSpan * 0.52), L.wingY + 0.06 * S, L.wingRootZ - 0.18 * S],
            [sgn * L.halfSpan, L.wingY + 0.15 * S, L.wingRootZ - 0.42 * S]
        ];
        const wingGeo = makeLoftSurface(wingPts, [
            { t: 0.0, profile: 'airfoil', thickness: 0.34 * S, chord: 2.15 * S },
            { t: 0.52, profile: 'airfoil', thickness: 0.24 * S, chord: 1.62 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.13 * S, chord: 0.94 * S }
        ], { tubularSeg: 10, radialSeg: 12, closed: true, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        const wingMesh = markNamedPart(makeMesh(`main_wing_${side}`, wingGeo, matBody));
        fuselagePivot.add(wingMesh);
        wingGeo.dispose();

        const wingletPts = [
            [sgn * (L.halfSpan - 0.04 * S), L.wingY + 0.14 * S, L.wingRootZ - 0.42 * S],
            [sgn * (L.halfSpan + 0.18 * S), L.wingY + 0.82 * S, L.wingRootZ - 0.72 * S]
        ];
        const wingletGeo = makeLoftSurface(wingletPts, [
            { t: 0.0, profile: 'airfoil', thickness: 0.11 * S, chord: 0.86 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.06 * S, chord: 0.42 * S }
        ], { tubularSeg: 5, radialSeg: 10, closed: true, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
        fuselagePivot.add(makeMesh(`winglet_${side}`, wingletGeo, matTail));
        wingletGeo.dispose();

        const navMat = sgn > 0 ? matNavRed : matNavGreen;
        const navLight = makeMesh(`wingtip_nav_${side}`, makeRoundedBox(0.10 * S, 0.09 * S, 0.20 * S, 0.03 * S, 1, 2.5), navMat, false);
        navLight.position.set(sgn * (L.halfSpan + 0.02 * S), L.wingY + 0.18 * S, L.wingRootZ - 0.16 * S);
        fuselagePivot.add(navLight);

        const ailX = sgn * (L.halfSpan * 0.74);
        const ailZ = L.wingRootZ - 0.96 * S;
        const aileronPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot, [ailX, L.wingY + 0.10 * S, ailZ], {
            role: 'control_surface', axes: ['x'], limitsDeg: { x: [-22, 22] }
        }));
        const ailMesh = makeMesh(`aileron_blade_${side}`, makeRoundedBox(L.halfSpan * 0.34, 0.075 * S, 0.30 * S, 0.018 * S, 1, 2.4), matAccent);
        ailMesh.position.set(0, 0, -0.14 * S);
        aileronPivot.add(ailMesh);

        for (let fi = 0; fi < 2; fi++) {
            const fx = sgn * (1.72 * S + fi * 1.45 * S);
            const fairing = makeMesh(`flap_fairing_${side}_${fi}`, makeRoundedBox(0.14 * S, 0.16 * S, 0.78 * S, 0.04 * S, 1, 2.4), matBelly);
            fairing.position.set(fx, L.wingY - 0.16 * S, L.wingRootZ - 0.84 * S);
            fuselagePivot.add(fairing);
        }

        enginePositionsX.forEach((ex, idx) => {
            const engTag = `${idx === 0 ? 'in' : 'out'}_${side}`;
            const engX = sgn * ex;
            const engY = L.wingY - 0.26 * S;
            const engZ = L.wingRootZ - 0.25 * S;

            const nac = makeMesh(`engine_nacelle_${engTag}`, nacelleGeo, matBody);
            nac.position.set(engX, engY, engZ);
            const intake = makeMesh(`engine_intake_${engTag}`, makeRecessedPanel(0.32 * S, 0.18 * S, 0.12 * S, 0.03 * S, 0.07 * S, 0.01 * S), matTrim);
            intake.position.set(engX, engY - 0.28 * S, engZ + 1.88 * S);
            const exhaust = makeMesh(`engine_exhaust_${engTag}`, makeRoundedBox(0.16 * S, 0.14 * S, 0.26 * S, 0.03 * S, 1, 2.5), matMetal);
            exhaust.position.set(engX, engY - 0.12 * S, engZ - 0.04 * S);
            fuselagePivot.add(nac, intake, exhaust);

            const propPivot = markNamedPart(mountPivotAtLocal(`prop_${engTag}_pivot`, fuselagePivot, [engX, engY, engZ + 2.02 * S], {
                role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
                idleMotion: { spinRpm: 180, spinAxis: 'z' }
            }));
            propPivot.add(makeMesh(`prop_spinner_${engTag}`, spinnerGeo, matAccent));
            for (let b = 0; b < 4; b++) {
                const blade = makeMesh(`prop_blade_${engTag}_${b}`, propBladeGeo, matTrim);
                blade.rotation.z = (b * Math.PI) * 0.5;
                blade.position.z = 0.08 * S;
                propPivot.add(blade);
            }

            addSocket(`thruster_fx_${thrusterIdx++}`, fuselagePivot, [engX, engY - 0.12 * S, engZ - 0.22 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
        });

        if (sgn > 0) {
            mountSurfaceDecal('wing_reg_decal', wingMesh, decalWingReg, [1.55 * S, 0.68 * S], {
                face: '+y', surfaceOffset: 0.006 * S, conformToSurface: 'auto', offsetUV: [0.35 * S, 0.06 * S]
            });
        }
    }
    propBladeGeo.dispose();
    nacelleGeo.dispose();
    spinnerGeo.dispose();

    const finPts = [
        [0, L.finBaseY, -3.55 * S],
        [0, L.finTopY, -4.65 * S]
    ];
    const finGeo = makeLoftSurface(finPts, [
        { t: 0.0, profile: 'airfoil', thickness: 0.24 * S, chord: 2.25 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.12 * S, chord: 1.10 * S }
    ], { tubularSeg: 8, radialSeg: 12, closed: true, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    const finMesh = markNamedPart(makeMesh('vertical_tail_fin', finGeo, matTail));
    fuselagePivot.add(finMesh);
    finGeo.dispose();

    const dorsalFilletPts = [[0, 0], [1.45 * S, 0], [0.22 * S, 0.58 * S], [0, 0.58 * S]];
    const dorsalFilletGeo = makeBeveledExtrude(dorsalFilletPts, 0.20 * S, 0.03 * S, { axis: 'x', bevelSegments: 2 });
    const dorsalFillet = makeMesh('tail_dorsal_fillet', dorsalFilletGeo, matTail);
    dorsalFillet.position.set(0.10 * S, L.finBaseY - 0.06 * S, -2.55 * S);
    fuselagePivot.add(dorsalFillet);
    dorsalFilletGeo.dispose();

    for (const sgn of [-1, 1]) {
        mountSurfaceDecal(`tail_emblem_${sgn > 0 ? 'l' : 'r'}`, finMesh, decalTail, [0.76 * S, 0.76 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.006 * S, conformToSurface: 'auto', offsetUV: [-0.08 * S, 0.12 * S]
        });
    }

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, L.finBaseY + 1.10 * S, -4.96 * S], {
        role: 'control_surface', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [-0.42, 0, 0] });
    const rudderBlade = makeMesh('rudder_blade', makeRoundedBox(0.11 * S, 2.02 * S, 0.46 * S, 0.025 * S, 1, 2.4), matAccent);
    rudderBlade.position.set(0, 0, -0.22 * S);
    rudderOffset.add(rudderBlade);

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const hStabPts = [
            [sgn * 0.22 * S, L.hStabY, -4.18 * S],
            [sgn * 2.28 * S, L.hStabY + 0.08 * S, -4.74 * S]
        ];
        const hStabGeo = makeLoftSurface(hStabPts, [
            { t: 0.0, profile: 'airfoil', thickness: 0.14 * S, chord: 1.15 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.07 * S, chord: 0.58 * S }
        ], { tubularSeg: 6, radialSeg: 10, closed: true, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        fuselagePivot.add(makeMesh(`horiz_stab_${side}`, hStabGeo, matBody));
        hStabGeo.dispose();

        const elevPivot = markNamedPart(mountPivotAtLocal(`elevator_${side}_pivot`, fuselagePivot, [sgn * 1.24 * S, L.hStabY + 0.04 * S, -4.92 * S], {
            role: 'control_surface', axes: ['x'], limitsDeg: { x: [-20, 20] }
        }));
        const elevBlade = makeMesh(`elevator_blade_${side}`, makeRoundedBox(1.56 * S, 0.065 * S, 0.26 * S, 0.016 * S, 1, 2.4), matAccent);
        elevBlade.position.set(0, 0, -0.12 * S);
        elevPivot.add(elevBlade);
    }

    const noseGearPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, L.bellyY + 0.12 * S, L.noseGearZ], {
        role: 'landing_gear', axes: ['x'], limitsDeg: { x: [-92, 0] }
    }));
    const noseDropY = L.rNoseWheel - (L.bellyY + 0.12 * S);
    makeStrutBetween('nose_oleo_upper', [0, 0.04 * S, 0], [0, noseDropY + 0.16 * S, 0], [0.068 * S, 0.056 * S], matMetal, { parent: noseGearPivot });
    makeStrutBetween('nose_oleo_piston', [0, noseDropY + 0.18 * S, 0], [0, noseDropY + 0.02 * S, 0], 0.042 * S, matChrome, { parent: noseGearPivot });
    makeStrutBetween('nose_drag_brace', [0, -0.02 * S, 0.28 * S], [0, noseDropY + 0.24 * S, 0], 0.032 * S, matTrim, { parent: noseGearPivot });
    const noseAxle = makeStrutBetween('nose_wheel_axle', [-0.18 * S, noseDropY, 0], [0.18 * S, noseDropY, 0], 0.036 * S, matChrome, { parent: noseGearPivot });
    const noseLamp = makeMesh('nose_taxi_light', makeRoundedBox(0.14 * S, 0.10 * S, 0.08 * S, 0.02 * S, 1, 2.5), matLandingLight, false);
    noseLamp.position.set(0, noseDropY + 0.28 * S, 0.07 * S);
    noseGearPivot.add(noseLamp);

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', noseGearPivot, [0, noseDropY, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    for (const sgn of [-1, 1]) {
        const wSide = sgn > 0 ? 'l' : 'r';
        const wRes = buildVehicleWheel(`wheel_nose_${wSide}`, wheelFrontPivot, {
            scale: S, wheelR: L.rNoseWheel, tireW: L.noseTireW, side: wSide, spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matAccent });
        wRes.group.position.x = sgn * 0.14 * S;

        const bayDoor = makeMesh(`nose_gear_door_${wSide}`, makeRoundedBox(0.05 * S, 0.30 * S, 0.72 * S, 0.012 * S, 1, 2.4), matBelly);
        bayDoor.position.set(sgn * 0.30 * S, L.bellyY - 0.04 * S, L.noseGearZ);
        fuselagePivot.add(bayDoor);
    }

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const sponson = makeMesh(`gear_sponson_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.74 * S, 2.55 * S, 0.14 * S, 2, 2.3)), matBelly);
        sponson.position.set(sgn * L.sponsonX, L.bellyY + 0.42 * S, L.mainGearZ);
        fuselagePivot.add(sponson);

        const gearPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * (L.sponsonX + 0.10 * S), L.bellyY + 0.22 * S, L.mainGearZ], {
            role: 'landing_gear', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-85, 0] : [0, 85] }
        }));
        const mainDropY = L.rMainWheel - (L.bellyY + 0.22 * S);
        const outX = sgn * (L.mainGearX - (L.sponsonX + 0.10 * S));
        makeStrutBetween(`main_strut_${side}`, [0, 0.04 * S, 0], [outX * 0.65, mainDropY + 0.06 * S, 0], [0.075 * S, 0.060 * S], matMetal, { parent: gearPivot });
        makeStrutBetween(`main_bogie_beam_${side}`, [outX * 0.65, mainDropY, -0.52 * S], [outX * 0.65, mainDropY, 0.52 * S], 0.048 * S, matTrim, { parent: gearPivot });

        for (const [bTag, zOff] of [['f', 0.48 * S], ['r', -0.48 * S]]) {
            makeStrutBetween(`main_axle_${side}_${bTag}`, [outX * 0.45, mainDropY, zOff], [outX, mainDropY, zOff], 0.040 * S, matChrome, { parent: gearPivot });
            const wPivot = mountPivotAtLocal(`wheel_m${side}_${bTag}_pivot`, gearPivot, [outX, mainDropY, zOff], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_main_${side}_${bTag}`, wPivot, {
                scale: S, wheelR: L.rMainWheel, tireW: L.mainTireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matAccent });
        }
    }

    const satcomDome = makeMesh('dorsal_satcom_radome', makeRoundedBox(0.46 * S, 0.22 * S, 1.18 * S, 0.09 * S, 2, 2.2), matBody);
    satcomDome.position.set(-0.18 * S, L.crownY + 0.06 * S, 1.85 * S);
    const vhfBlade = makeMesh('dorsal_vhf_antenna', makeRoundedBox(0.04 * S, 0.34 * S, 0.22 * S, 0.01 * S, 1, 2.4), matAccent);
    vhfBlade.position.set(0.14 * S, L.crownY + 0.14 * S, -1.55 * S);
    vhfBlade.rotation.x = -0.22;
    const topBeacon = makeMesh('anti_collision_beacon', makeRoundedBox(0.12 * S, 0.11 * S, 0.16 * S, 0.04 * S, 1, 2.4), matNavRed, false);
    topBeacon.position.set(0, L.crownY + 0.08 * S, -0.78 * S);
    const tailBeacon = makeMesh('tail_tip_beacon', makeRoundedBox(0.09 * S, 0.10 * S, 0.14 * S, 0.03 * S, 1, 2.4), matLandingLight, false);
    tailBeacon.position.set(0, L.finTopY + 0.03 * S, -4.78 * S);
    const crewDoorOutline = makeMesh('crew_boarding_door_frame', makeRoundedBox(0.04 * S, 0.86 * S, 0.56 * S, 0.015 * S, 1, 2.4), matTrim);
    crewDoorOutline.position.set(-L.fuselageHalfW + 0.02 * S, L.fuselageY - 0.12 * S, 2.52 * S);
    const apuExhaust = makeMesh('apu_exhaust_port', makeRoundedBox(0.14 * S, 0.14 * S, 0.22 * S, 0.03 * S, 1, 2.4), matMetal);
    apuExhaust.position.set(L.sponsonX, L.bellyY + 0.42 * S, L.mainGearZ - 1.32 * S);
    const pitotProbe = makeMesh('pitot_sensor_probe', makeRoundedBox(0.16 * S, 0.035 * S, 0.24 * S, 0.01 * S, 1, 2.5), matChrome);
    pitotProbe.position.set(0.86 * S, L.fuselageY - 0.22 * S, 3.68 * S);
    fuselagePivot.add(satcomDome, vhfBlade, topBeacon, tailBeacon, crewDoorOutline, apuExhaust, pitotProbe);

    for (const sgn of [-1, 1]) {
        mountSurfaceDecal(`fuselage_livery_${sgn > 0 ? 'l' : 'r'}`, fuselageMesh, decalLivery, [3.15 * S, 0.78 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.008 * S, conformToSurface: 'auto', offsetUV: [0.35 * S, 0.08 * S]
        });
    }

    addSocket('driver_seat', fuselagePivot, [0.34 * S, L.fuselageY + 0.08 * S, 3.16 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', fuselagePivot, [0, L.bellyY + 0.28 * S, -1.55 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', fuselagePivot, [0, L.bellyY + 0.28 * S, -0.35 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(fuselageMesh, { name: 'col_fuselage', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({ name: 'col_wing_l', type: 'box', parentNode: fuselagePivot, center: [L.halfSpan * 0.55, L.wingY + 0.07 * S, L.wingRootZ - 0.18 * S], halfExtents: [L.halfSpan * 0.46, 0.22 * S, 0.85 * S], rot: [0, 0.06, 0.02], layer: 'vehicle' });
    addCollider({ name: 'col_wing_r', type: 'box', parentNode: fuselagePivot, center: [-L.halfSpan * 0.55, L.wingY + 0.07 * S, L.wingRootZ - 0.18 * S], halfExtents: [L.halfSpan * 0.46, 0.22 * S, 0.85 * S], rot: [0, -0.06, -0.02], layer: 'vehicle' });
    addCollider({ name: 'col_tail_fin', type: 'box', parentNode: fuselagePivot, center: [0, (L.finBaseY + L.finTopY) * 0.5, -4.15 * S], halfExtents: [0.22 * S, 1.15 * S, 0.95 * S], rot: [-0.36, 0, 0], layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            wheelRadius: Number(L.rMainWheel.toFixed(4)),
            wheelbase: Number((L.noseGearZ - L.mainGearZ).toFixed(4))
        }
    });
}