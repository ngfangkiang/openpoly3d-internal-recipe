// Asset: airport_cargo_plane | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | High-Wing Heavy Freighter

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
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flyable_aircraft', 'openable_cargo_ramp', 'retractable_gear', 'cargo_transport'],
    sceneTags: ['aircraft', 'cargo_plane', 'airport', 'freighter', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'air_express', options: ['air_express', 'polar_freighter', 'tactical_airlift'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.14, step: 0.06 },
        engineLayout: { type: 'select', group: 'structure', default: 'twin_turbofan', options: ['twin_turbofan', 'quad_turboprop'] },
        rampOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Air Express Twin-Jet', values: { colorway: 'air_express', accentColor: '', wingSpanRatio: 1.0, engineLayout: 'twin_turbofan', rampOpen: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Polar Freighter', values: { colorway: 'polar_freighter', accentColor: '', wingSpanRatio: 0.88, engineLayout: 'twin_turbofan', rampOpen: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Quad-Prop Loading', values: { colorway: 'air_express', accentColor: '', wingSpanRatio: 1.14, engineLayout: 'quad_turboprop', rampOpen: 0.85, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Tactical Airlift', values: { colorway: 'tactical_airlift', accentColor: '#00E5FF', wingSpanRatio: 1.0, engineLayout: 'twin_turbofan', rampOpen: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Polar Quad-Prop Ramp', values: { colorway: 'polar_freighter', accentColor: '#FF9E2C', wingSpanRatio: 1.06, engineLayout: 'quad_turboprop', rampOpen: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['airport_baggage_tractor', 'airport_control_tower', 'airport_cargo_container', 'airport_fuel_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeStrutBetween, buildVehicleWheel, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['air_express', 'polar_freighter', 'tactical_airlift'], 'air_express');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanRatio = clamp(options.wingSpanRatio, 0.88, 1.14, 1.0);
    const engineLayout = pick(options.engineLayout, ['twin_turbofan', 'quad_turboprop'], 'twin_turbofan');
    const rampOpen = clamp(options.rampOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpanRatio, engineLayout, rampOpen, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        air_express: { body: '#EEF5FB', belly: '#3B4A5E', stripe: '#2F6FD6', accent: '#FF9E2C', trim: '#2E3440', metal: '#B8C4D0', code: 'AE-740' },
        polar_freighter: { body: '#F4F7FA', belly: '#47515E', stripe: '#C93B4B', accent: '#FF9E2C', trim: '#252B33', metal: '#C4CFD9', code: 'PF-209' },
        tactical_airlift: { body: '#6E777F', belly: '#485057', stripe: '#3A414A', accent: '#FF9E2C', trim: '#252A30', metal: '#98A2AC', code: 'TA-017' }
    };
    const pal = PALETTES[colorway] || PALETTES.air_express;
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        fuseLen: 10.6 * S,
        zNose: 5.20 * S,
        zRear: -5.40 * S,
        fuseHalfW: 1.12 * S,
        bellyY: 1.02 * S,
        fuseCenterY: 2.08 * S,
        fuseTopY: 3.16 * S,
        wingSpan: 10.8 * wingSpanRatio * S,
        wingHalfSpan: 5.4 * wingSpanRatio * S,
        wingRootY: 2.98 * S,
        wingTipY: 2.66 * S,
        rWheelNose: 0.28 * S,
        tireWNose: 0.20 * S,
        rWheelMain: 0.35 * S,
        tireWMain: 0.25 * S,
        noseGearZ: 3.45 * S,
        mainGearZ: -0.32 * S,
        mainGearTrackX: 1.44 * S,
        rampHingeY: 1.16 * S,
        rampHingeZ: -2.42 * S,
        rampLen: 1.72 * S,
        rampW: 1.24 * S
    });

    const matBody = makeMat('mat_plane_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.34, metalness: 0.12,
        hdrClearcoat: 0.72, microKind: 'panel_lines'
    });
    const matBelly = makeMat('mat_plane_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.46, metalness: 0.16, microKind: 'panel_lines'
    });
    const matStripe = makeMat('mat_plane_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.30, metalness: 0.14, hdrClearcoat: 0.78
    });
    const matAccent = makeMat('mat_plane_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.36, metalness: 0.10
    });
    const matTrim = makeMat('mat_plane_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_plane_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_plane_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTire = makeMat('mat_plane_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_plane_rim', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_plane_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_plane_caliper', 'primary_surface', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.34, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_plane_glass', 'glass_clear', {
        color: '#7EC8E3', roughness: 0.08, metalness: 0.22, transparent: true, opacity: 0.58,
        side: THREE.FrontSide, depthWrite: false
    });
    const matLightWhite = makeMat('mat_plane_light_white', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matNavRed = makeMat('mat_plane_nav_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.30,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.30,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_plane_nav_green', 'emissive_core', {
        color: '#00E676', roughness: 0.14, metalness: 0.05,
        emissive: '#00E676', emissiveIntensity: nightMode ? 1.5 : 0.30,
        dayEmissive: '#00E676', dayEmissiveIntensity: 0.30,
        nightEmissive: '#00E676', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matCabinGlow = makeMat('mat_plane_cabin_glow', 'emissive_core', {
        color: accentHex, roughness: 0.16, metalness: 0.05,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.25 : 0.18,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.18,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const decalSideLivery = makeCanvasDecal('decal_cargo_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.56, w, h * 0.24);
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, h * 0.80, w, h * 0.12);
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('AIR CARGO', w * 0.08, h * 0.32, w * 0.58);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'right';
        ctx.fillText(pal.code, w * 0.92, h * 0.34, w * 0.28);
    }, { width: 512, height: 160, roughness: 0.36 });

    const decalTailEmblem = makeCanvasDecal('decal_tail_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(w * 0.12, h * 0.78);
        ctx.lineTo(w * 0.50, h * 0.16);
        ctx.lineTo(w * 0.88, h * 0.78);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.72);
        ctx.lineTo(w * 0.50, h * 0.34);
        ctx.lineTo(w * 0.74, h * 0.72);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('01', w * 0.50, h * 0.62, w * 0.44);
    }, { width: 256, height: 256, roughness: 0.34 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.air_express;
        const ax = rHex(applied.accentColor, p.accent);
        if (matByName.mat_plane_body) matByName.mat_plane_body.color.set(p.body);
        if (matByName.mat_plane_belly) matByName.mat_plane_belly.color.set(p.belly);
        if (matByName.mat_plane_stripe) matByName.mat_plane_stripe.color.set(p.stripe);
        if (matByName.mat_plane_accent) matByName.mat_plane_accent.color.set(ax);
        if (matByName.mat_plane_trim) matByName.mat_plane_trim.color.set(p.trim);
        if (matByName.mat_plane_metal) matByName.mat_plane_metal.color.set(p.metal);
        if (matByName.mat_plane_cabin_glow) {
            matByName.mat_plane_cabin_glow.color.set(ax);
            setDayEmissive(matByName.mat_plane_cabin_glow, ax, 0.18);
            setNightEmissive(matByName.mat_plane_cabin_glow, ax, 1.25);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-15, 15], z: [-18, 18] }
    }));

    const makeCargoSection = (hw, topY, botY, chinRatio = 0.74) => {
        const midY = (topY + botY) * 0.5;
        const halfH = (topY - botY) * 0.5;
        return [
            [0, topY],
            [hw * 0.54, topY - halfH * 0.08],
            [hw * 0.90, midY + halfH * 0.44],
            [hw, midY - halfH * 0.06],
            [hw * 0.92, botY + halfH * 0.34],
            [hw * chinRatio, botY + halfH * 0.04],
            [0, botY],
            [-hw * chinRatio, botY + halfH * 0.04],
            [-hw * 0.92, botY + halfH * 0.34],
            [-hw, midY - halfH * 0.06],
            [-hw * 0.90, midY + halfH * 0.44],
            [-hw * 0.54, topY - halfH * 0.08]
        ];
    };

    const fuseStations = [
        { z: L.zRear, hw: 0.18 * S, topY: 3.12 * S, botY: 2.72 * S, chin: 0.65 },
        { z: -4.10 * S, hw: 0.68 * S, topY: 3.14 * S, botY: 2.02 * S, chin: 0.72 },
        { z: -2.60 * S, hw: 1.06 * S, topY: 3.16 * S, botY: 1.16 * S, chin: 0.78 },
        { z: -1.20 * S, hw: L.fuseHalfW, topY: L.fuseTopY, botY: L.bellyY, chin: 0.80 },
        { z: 1.40 * S, hw: L.fuseHalfW, topY: L.fuseTopY, botY: L.bellyY, chin: 0.80 },
        { z: 2.75 * S, hw: 1.04 * S, topY: 3.06 * S, botY: 1.08 * S, chin: 0.76 },
        { z: 3.85 * S, hw: 0.84 * S, topY: 2.66 * S, botY: 1.18 * S, chin: 0.70 },
        { z: 4.72 * S, hw: 0.48 * S, topY: 2.18 * S, botY: 1.38 * S, chin: 0.66 },
        { z: L.zNose, hw: 0.08 * S, topY: 1.84 * S, botY: 1.66 * S, chin: 0.60 }
    ];
    const fusePath = fuseStations.map((st) => [0, 0, st.z]);
    const fuseLoftStations = fuseStations.map((st, idx) => ({
        t: idx / (fuseStations.length - 1),
        profile: makeCargoSection(st.hw, st.topY, st.botY, st.chin),
        scaleX: 1,
        scaleY: 1
    }));
    const fuseGeo = makeLoftSurface(fusePath, fuseLoftStations, {
        tubularSeg: 26, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const fuselageMesh = markNamedPart(makeMesh('fuselage_hull', fuseGeo, matBody));
    fuselagePivot.add(fuselageMesh);
    fuseGeo.dispose();

    const radomeGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0.04 * S], [0.42 * S, 0.16 * S], [0.50 * S, 0.36 * S], [0, 0.38 * S]
    ], 16);
    radomeGeo.rotateX(Math.PI * 0.5);
    const radome = makeMesh('nose_radome', radomeGeo, matBelly);
    radome.position.set(0, 1.76 * S, 4.78 * S);
    fuselagePivot.add(radome);
    radomeGeo.dispose();

    const wingboxFairingGeo = makeLoftSurface(
        [[0, 3.00 * S, -1.65 * S], [0, 3.06 * S, 0.10 * S], [0, 3.00 * S, 1.85 * S]],
        [
            { t: 0, profile: 'd_trim', scaleX: 0.24 * S, scaleY: 0.62 * S },
            { t: 0.5, profile: 'd_trim', scaleX: 0.36 * S, scaleY: 1.02 * S },
            { t: 1, profile: 'd_trim', scaleX: 0.22 * S, scaleY: 0.58 * S }
        ],
        { tubularSeg: 14, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true }
    );
    fuselagePivot.add(makeMesh('dorsal_wingbox_fairing', wingboxFairingGeo, matBody));
    wingboxFairingGeo.dispose();

    const satcomDome = makeMesh('satcom_radome_asym', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.18 * S, 0.92 * S, 0.08 * S, 2, 2.3)), matBelly);
    satcomDome.position.set(0.14 * S, 3.34 * S, 0.85 * S);
    const vhfAnt = makeMesh('vhf_blade_antenna', bakeConvexEdgeHighlight(makeRoundedBox(0.03 * S, 0.34 * S, 0.22 * S, 0.01 * S, 2, 2.4)), matTrim);
    vhfAnt.position.set(0, 3.32 * S, 2.25 * S);
    vhfAnt.rotation.x = -0.28;
    const dorsalBeacon = makeMesh('dorsal_strobe_beacon', makeRoundedBox(0.11 * S, 0.09 * S, 0.16 * S, 0.035 * S, 2, 2.4), matNavRed, false);
    dorsalBeacon.position.set(0, 3.37 * S, -0.35 * S);
    fuselagePivot.add(satcomDome, vhfAnt, dorsalBeacon);

    const cockpitFrame = makeMesh('cockpit_window_frame', bakeConvexEdgeHighlight(makeRoundedBox(1.56 * S, 0.44 * S, 1.06 * S, 0.08 * S, 2, 2.4)), matTrim);
    cockpitFrame.position.set(0, 2.54 * S, 3.42 * S);
    cockpitFrame.rotation.x = 0.28;
    const cockpitGlass = makeMesh('cockpit_windshield_glass', makeRoundedBox(1.48 * S, 0.34 * S, 0.96 * S, 0.06 * S, 2, 2.4), matGlass, false);
    cockpitGlass.position.set(0, 2.56 * S, 3.48 * S);
    cockpitGlass.rotation.x = 0.28;
    const centerMullion = makeMesh('cockpit_center_mullion', makeRoundedBox(0.055 * S, 0.36 * S, 0.14 * S, 0.012 * S, 1, 2.5), matTrim);
    centerMullion.position.set(0, 2.56 * S, 3.92 * S);
    centerMullion.rotation.x = 0.38;
    const glareDash = makeMesh('cockpit_glareshield', makeRoundedBox(1.22 * S, 0.14 * S, 0.48 * S, 0.03 * S, 2, 2.5), matTrim);
    glareDash.position.set(0, 2.38 * S, 3.46 * S);
    const hudStrip = makeMesh('cockpit_avionics_glow', makeRoundedBox(0.96 * S, 0.07 * S, 0.05 * S, 0.015 * S, 1, 2.5), matCabinGlow, false);
    hudStrip.position.set(0, 2.44 * S, 3.68 * S);
    fuselagePivot.add(cockpitFrame, cockpitGlass, centerMullion, glareDash, hudStrip);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pilotSeat = makeMesh(`pilot_seat_${tag}`, makeRoundedBox(0.34 * S, 0.44 * S, 0.32 * S, 0.05 * S, 2, 2.4), matBelly);
        pilotSeat.position.set(sgn * 0.30 * S, 2.44 * S, 3.18 * S);
        const pitot = makeMesh(`pitot_probe_${tag}`, makeRoundedBox(0.08 * S, 0.028 * S, 0.24 * S, 0.008 * S, 1, 2.5), matChrome);
        pitot.position.set(sgn * 0.78 * S, 1.92 * S, 4.12 * S);
        fuselagePivot.add(pilotSeat, pitot);
    }

    const crewDoor = makeMesh('crew_door_port', makeRecessedPanel(0.06 * S, 0.92 * S, 0.56 * S, 0.04 * S, 0.025 * S, 0.012 * S, { upAxis: '+x' }), matBelly);
    crewDoor.position.set(1.06 * S, 1.76 * S, 2.32 * S);
    const crewWindow = makeMesh('crew_door_window', makeRoundedBox(0.04 * S, 0.22 * S, 0.18 * S, 0.03 * S, 1, 2.4), matGlass, false);
    crewWindow.position.set(1.08 * S, 1.98 * S, 2.32 * S);
    const apuLouvre = makeMesh('apu_exhaust_stbd', makeRecessedPanel(0.08 * S, 0.26 * S, 0.42 * S, 0.03 * S, 0.04 * S, 0.01 * S, { upAxis: '-x' }), matTrim);
    apuLouvre.position.set(-1.08 * S, 1.88 * S, -1.55 * S);
    fuselagePivot.add(crewDoor, crewWindow, apuLouvre);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sponson = makeMesh(`gear_sponson_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.72 * S, 2.75 * S, 0.16 * S, 2, 2.4)), matBelly);
        sponson.position.set(sgn * 1.24 * S, 1.32 * S, -0.32 * S);
        const wheelBay = makeMesh(`main_gear_bay_${tag}`, makeRecessedPanel(0.42 * S, 0.16 * S, 1.56 * S, 0.05 * S, 0.10 * S, 0.015 * S, { upAxis: '-y' }), matTrim);
        wheelBay.position.set(sgn * 1.32 * S, 1.00 * S, -0.32 * S);
        const gearDoor = makeMesh(`main_gear_door_${tag}`, makeRoundedBox(0.045 * S, 0.48 * S, 1.32 * S, 0.012 * S, 1, 2.5), matBody);
        gearDoor.position.set(sgn * 1.54 * S, 1.12 * S, -0.32 * S);
        gearDoor.rotation.z = sgn * 0.18;
        fuselagePivot.add(sponson, wheelBay, gearDoor);
    }

    const cargoBayHold = makeMesh('rear_cargo_bay_recess', makeRecessedPanel(L.rampW + 0.12 * S, 1.18 * S, 0.96 * S, 0.07 * S, 0.78 * S, 0.02 * S, { upAxis: '-z' }), matTrim);
    cargoBayHold.position.set(0, 1.76 * S, -2.54 * S);
    const cargoBayLight = makeMesh('cargo_bay_interior_light', makeRoundedBox(0.76 * S, 0.06 * S, 0.18 * S, 0.015 * S, 1, 2.5), matCabinGlow, false);
    cargoBayLight.position.set(0, 2.24 * S, -2.52 * S);
    fuselagePivot.add(cargoBayHold, cargoBayLight);

    const cargoRampPivot = markNamedPart(mountPivotAtLocal('cargo_ramp_pivot', fuselagePivot, [0, L.rampHingeY, L.rampHingeZ], {
        role: 'cargo_ramp', axes: ['x'], limitsDeg: { x: [-36, 4] }
    }));
    const cargoRampHost = makeOffsetGroup(cargoRampPivot, 'cargo_ramp_offset', { rot: [-rampOpen * 0.56, 0, 0] });
    const rampDeck = makeMesh('cargo_ramp_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.rampW, 0.14 * S, L.rampLen, 0.03 * S, 2, 2.5)), matBelly);
    rampDeck.position.set(0, 0.07 * S, -L.rampLen * 0.5);
    const rampToe = makeMesh('cargo_ramp_toe_plate', makeRoundedBox(L.rampW * 0.92, 0.06 * S, 0.24 * S, 0.014 * S, 2, 2.5), matAccent);
    rampToe.position.set(0, 0.04 * S, -L.rampLen - 0.08 * S);
    rampToe.rotation.x = 0.14;
    cargoRampHost.add(rampDeck, rampToe);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`cargo_ramp_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.16 * S, L.rampLen * 0.92, 0.015 * S, 1, 2.5), matMetal);
        rail.position.set(sgn * (L.rampW * 0.44), 0.15 * S, -L.rampLen * 0.48);
        cargoRampHost.add(rail);
        buildTelescopingPiston(
            `ramp_actuator_${sgn > 0 ? 'l' : 'r'}`,
            fuselagePivot, [sgn * 0.62 * S, 1.98 * S, -2.52 * S],
            cargoRampHost, [sgn * 0.56 * S, 0.14 * S, -0.92 * S],
            [0.032 * S, 0.018 * S],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 2.2 }
        );
    }

    const upperDoorPivot = markNamedPart(mountPivotAtLocal('cargo_upper_door_pivot', fuselagePivot, [0, 2.38 * S, -3.72 * S], {
        role: 'cargo_upper_door', axes: ['x'], limitsDeg: { x: [-4, 34] }
    }));
    const upperDoorHost = makeOffsetGroup(upperDoorPivot, 'cargo_upper_door_offset', { rot: [rampOpen * 0.42, 0, 0] });
    const upperDoorMesh = makeMesh('cargo_upper_clamshell', bakeConvexEdgeHighlight(makeRoundedBox(L.rampW * 0.94, 0.12 * S, 1.12 * S, 0.03 * S, 2, 2.5)), matBody);
    upperDoorMesh.position.set(0, -0.04 * S, 0.56 * S);
    upperDoorHost.add(upperDoorMesh);

    const propCountPerWing = engineLayout === 'quad_turboprop' ? 2 : 1;
    let thrusterIdx = 1;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingGeo = makeLoftSurface(
            [
                [sgn * 0.72 * S, L.wingRootY, 0.48 * S],
                [sgn * (L.wingHalfSpan * 0.52), L.wingRootY - 0.16 * S, -0.18 * S],
                [sgn * L.wingHalfSpan, L.wingTipY, -1.08 * S]
            ],
            [
                { t: 0, profile: 'airfoil', thickness: 0.34 * S, chord: 2.32 * S },
                { t: 0.5, profile: 'airfoil', thickness: 0.24 * S, chord: 1.66 * S },
                { t: 1, profile: 'airfoil', thickness: 0.14 * S, chord: 0.88 * S }
            ],
            { tubularSeg: 16, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side }
        );
        const wingMesh = markNamedPart(makeMesh(`main_wing_${side}`, wingGeo, matBody));
        fuselagePivot.add(wingMesh);
        wingGeo.dispose();

        const wingletGeo = makeLoftSurface(
            [
                [sgn * (L.wingHalfSpan - 0.04 * S), L.wingTipY - 0.02 * S, -1.06 * S],
                [sgn * (L.wingHalfSpan + 0.30 * S), L.wingTipY + 0.86 * S, -1.46 * S]
            ],
            [
                { t: 0, profile: 'airfoil', thickness: 0.12 * S, chord: 0.82 * S },
                { t: 1, profile: 'airfoil', thickness: 0.06 * S, chord: 0.36 * S }
            ],
            { tubularSeg: 8, radialSeg: 10, normalHint: [sgn, 0.28, 0], binormalHint: [0, 0, 1] }
        );
        fuselagePivot.add(makeMesh(`winglet_${side}`, wingletGeo, matStripe));
        wingletGeo.dispose();

        const navLight = makeMesh(`wingtip_nav_${side}`, makeRoundedBox(0.10 * S, 0.09 * S, 0.18 * S, 0.03 * S, 1, 2.4), side === 'l' ? matNavRed : matNavGreen, false);
        navLight.position.set(sgn * (L.wingHalfSpan + 0.08 * S), L.wingTipY + 0.04 * S, -0.78 * S);
        fuselagePivot.add(navLight);

        for (const [fIdx, frac] of [0.28, 0.52, 0.74].entries()) {
            const fx = sgn * (0.72 * S + (L.wingHalfSpan - 0.72 * S) * frac);
            const fy = L.wingRootY - 0.32 * S * frac - 0.16 * S;
            const fz = 0.48 * S - 1.56 * S * frac - 0.64 * S;
            const canoe = makeMesh(`flap_track_canoe_${side}${fIdx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.78 * S, 0.04 * S, 2, 2.3)), matBelly);
            canoe.position.set(fx, fy, fz);
            fuselagePivot.add(canoe);
        }

        const ailPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot, [sgn * (L.wingHalfSpan * 0.76), L.wingTipY + 0.08 * S, -1.24 * S], {
            role: 'wing_aileron', axes: ['x'], limitsDeg: { x: [-22, 22] }
        }));
        const ailOff = makeOffsetGroup(ailPivot, `aileron_${side}_offset`, { rot: [0, -sgn * 0.22, -sgn * 0.06] });
        const ailBlade = makeMesh(`aileron_blade_${side}`, makeRoundedBox(1.22 * S * wingSpanRatio, 0.065 * S, 0.28 * S, 0.015 * S, 1, 2.5), matAccent);
        ailBlade.position.set(0, 0, -0.14 * S);
        ailOff.add(ailBlade);

        const engineFracs = engineLayout === 'quad_turboprop' ? [0.38, 0.68] : [0.42];
        for (const [eIdx, eFrac] of engineFracs.entries()) {
            const ex = sgn * (0.72 * S + (L.wingHalfSpan - 0.72 * S) * eFrac);
            const wingLocalY = L.wingRootY - (L.wingRootY - L.wingTipY) * eFrac;
            const wingLocalZ = 0.48 * S - 1.56 * S * eFrac;
            const ey = wingLocalY - (engineLayout === 'quad_turboprop' ? 0.34 * S : 0.62 * S);
            const ez = wingLocalZ + (engineLayout === 'quad_turboprop' ? 0.56 * S : 0.48 * S);

            const pylon = makeMesh(`engine_pylon_${side}${eIdx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.54 * S, 1.06 * S, 0.04 * S, 2, 2.4)), matBelly);
            pylon.position.set(ex, (wingLocalY + ey) * 0.5 + 0.04 * S, wingLocalZ + 0.14 * S);
            fuselagePivot.add(pylon);

            if (engineLayout === 'twin_turbofan') {
                const rNacelle = 0.50 * S;
                const nacGeo = makeLatheProfile([
                    [0.30 * S, -0.86 * S], [0.42 * S, -0.58 * S], [rNacelle, -0.12 * S],
                    [rNacelle, 0.52 * S], [0.44 * S, 0.82 * S], [0.39 * S, 0.84 * S],
                    [0.37 * S, 0.58 * S], [0.35 * S, -0.52 * S], [0.30 * S, -0.86 * S]
                ], 18);
                nacGeo.rotateX(Math.PI * 0.5);
                const nacelle = markNamedPart(makeMesh(`turbofan_nacelle_${side}${eIdx + 1}`, nacGeo, matBody));
                nacelle.position.set(ex, ey, ez);
                fuselagePivot.add(nacelle);
                nacGeo.dispose();

                const lipGeo = new THREE.TorusGeometry(0.42 * S, 0.048 * S, 8, 18);
                const lip = makeMesh(`turbofan_lip_${side}${eIdx + 1}`, lipGeo, matChrome);
                lip.position.set(ex, ey, ez + 0.82 * S);
                fuselagePivot.add(lip);
                lipGeo.dispose();

                const nozGeo = makeLatheProfile([[0, -0.34 * S], [0.16 * S, -0.22 * S], [0.28 * S, 0.12 * S], [0, 0.12 * S]], 14);
                nozGeo.rotateX(Math.PI * 0.5);
                const nozzle = makeMesh(`turbofan_exhaust_${side}${eIdx + 1}`, nozGeo, matTrim);
                nozzle.position.set(ex, ey, ez - 0.82 * S);
                fuselagePivot.add(nozzle);
                nozGeo.dispose();

                const fanPivot = markNamedPart(mountPivotAtLocal(`rotor_fan_${side}${eIdx + 1}_pivot`, fuselagePivot, [ex, ey, ez + 0.42 * S], {
                    role: 'engine_fan', axes: ['z'], limitsDeg: { z: [-360, 360] },
                    idleMotion: { spinRpm: 160, spinAxis: 'z' }
                }));
                const spinnerGeo = makeLatheProfile([[0, 0], [0.12 * S, 0.04 * S], [0.11 * S, 0.18 * S], [0, 0.28 * S]], 12);
                spinnerGeo.rotateX(Math.PI * 0.5);
                fanPivot.add(makeMesh(`fan_spinner_${side}${eIdx + 1}`, spinnerGeo, matTrim));
                spinnerGeo.dispose();
                for (let b = 0; b < 8; b++) {
                    const ang = (b / 8) * Math.PI * 2;
                    const blade = makeMesh(`fan_blade_${side}${eIdx + 1}_${b}`, makeRoundedBox(0.065 * S, 0.34 * S, 0.025 * S, 0.008 * S, 1, 2.5), matMetal);
                    blade.position.set(Math.cos(ang) * 0.22 * S, Math.sin(ang) * 0.22 * S, 0.04 * S);
                    blade.rotation.z = ang - Math.PI * 0.5;
                    blade.rotation.y = 0.45;
                    fanPivot.add(blade);
                }
                addSocket(`thruster_fx_${thrusterIdx++}`, fuselagePivot, [ex, ey, ez - 1.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
            } else {
                const pod = markNamedPart(makeMesh(`turboprop_nacelle_${side}${eIdx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.48 * S, 1.56 * S, 0.14 * S, 2, 2.3)), matBody));
                pod.position.set(ex, ey, ez);
                const chinIntake = makeMesh(`turboprop_intake_${side}${eIdx + 1}`, makeRecessedPanel(0.28 * S, 0.16 * S, 0.18 * S, 0.03 * S, 0.08 * S, 0.01 * S), matTrim);
                chinIntake.position.set(ex, ey - 0.16 * S, ez + 0.72 * S);
                const stack = makeMesh(`turboprop_exhaust_${side}${eIdx + 1}`, makeRoundedBox(0.12 * S, 0.14 * S, 0.28 * S, 0.03 * S, 1, 2.4), matChrome);
                stack.position.set(ex + sgn * 0.22 * S, ey + 0.04 * S, ez - 0.24 * S);
                fuselagePivot.add(pod, chinIntake, stack);

                const propPivot = markNamedPart(mountPivotAtLocal(`rotor_prop_${side}${eIdx + 1}_pivot`, fuselagePivot, [ex, ey + 0.02 * S, ez + 0.82 * S], {
                    role: 'engine_propeller', axes: ['z'], limitsDeg: { z: [-360, 360] },
                    idleMotion: { spinRpm: 220, spinAxis: 'z' }
                }));
                const propSpinGeo = makeLatheProfile([[0, 0], [0.16 * S, 0.02 * S], [0.14 * S, 0.20 * S], [0, 0.36 * S]], 12);
                propSpinGeo.rotateX(Math.PI * 0.5);
                propPivot.add(makeMesh(`prop_spinner_${side}${eIdx + 1}`, propSpinGeo, matAccent));
                propSpinGeo.dispose();
                for (let b = 0; b < 4; b++) {
                    const ang = (b / 4) * Math.PI * 2 + 0.35;
                    const pBlade = makeMesh(`prop_blade_${side}${eIdx + 1}_${b}`, makeRoundedBox(0.095 * S, 0.86 * S, 0.024 * S, 0.012 * S, 1, 2.5), matTrim);
                    pBlade.position.set(Math.cos(ang) * 0.48 * S, Math.sin(ang) * 0.48 * S, 0.06 * S);
                    pBlade.rotation.z = ang - Math.PI * 0.5;
                    pBlade.rotation.y = 0.34;
                    propPivot.add(pBlade);
                }
                addSocket(`thruster_fx_${thrusterIdx++}`, fuselagePivot, [ex, ey, ez - 0.82 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
            }
        }
    }

    const vFinGeo = makeLoftSurface(
        [
            [0, 2.74 * S, -3.55 * S],
            [0, 3.92 * S, -4.42 * S],
            [0, 5.02 * S, -5.06 * S]
        ],
        [
            { t: 0, profile: 'airfoil', thickness: 0.36 * S, chord: 2.15 * S },
            { t: 0.5, profile: 'airfoil', thickness: 0.26 * S, chord: 1.56 * S },
            { t: 1, profile: 'airfoil', thickness: 0.18 * S, chord: 1.12 * S }
        ],
        { tubularSeg: 12, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const vFinMesh = markNamedPart(makeMesh('vertical_tail_fin', vFinGeo, matBody));
    fuselagePivot.add(vFinMesh);
    vFinGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, 3.88 * S, -5.12 * S], {
        role: 'tail_rudder', axes: ['y'], limitsDeg: { y: [-24, 24] }
    }));
    const rudderOff = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [-0.46, 0, 0] });
    const rudderBlade = makeMesh('rudder_blade', makeRoundedBox(0.11 * S, 1.88 * S, 0.38 * S, 0.025 * S, 2, 2.5), matStripe);
    rudderBlade.position.set(0, 0, -0.18 * S);
    rudderOff.add(rudderBlade);

    const tBullet = makeMesh('t_tail_bullet_fairing', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.36 * S, 1.52 * S, 0.14 * S, 2, 2.3)), matStripe);
    tBullet.position.set(0, 5.04 * S, -4.96 * S);
    const tailBeacon = makeMesh('tail_strobe_beacon', makeRoundedBox(0.10 * S, 0.10 * S, 0.14 * S, 0.03 * S, 1, 2.4), matLightWhite, false);
    tailBeacon.position.set(0, 5.24 * S, -4.96 * S);
    fuselagePivot.add(tBullet, tailBeacon);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hStabGeo = makeLoftSurface(
            [
                [sgn * 0.10 * S, 5.04 * S, -4.84 * S],
                [sgn * 2.12 * S, 4.98 * S, -5.42 * S]
            ],
            [
                { t: 0, profile: 'airfoil', thickness: 0.16 * S, chord: 1.06 * S },
                { t: 1, profile: 'airfoil', thickness: 0.09 * S, chord: 0.56 * S }
            ],
            { tubularSeg: 10, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side }
        );
        fuselagePivot.add(makeMesh(`horizontal_stab_${side}`, hStabGeo, matBody));
        hStabGeo.dispose();

        const elevPivot = markNamedPart(mountPivotAtLocal(`elevator_${side}_pivot`, fuselagePivot, [sgn * 1.12 * S, 5.01 * S, -5.52 * S], {
            role: 'tail_elevator', axes: ['x'], limitsDeg: { x: [-20, 20] }
        }));
        const elevOff = makeOffsetGroup(elevPivot, `elevator_${side}_offset`, { rot: [0, -sgn * 0.25, 0] });
        const elevBlade = makeMesh(`elevator_blade_${side}`, makeRoundedBox(1.56 * S, 0.055 * S, 0.24 * S, 0.014 * S, 1, 2.5), matAccent);
        elevBlade.position.set(0, 0, -0.12 * S);
        elevOff.add(elevBlade);
    }

    const noseGearBay = makeMesh('nose_gear_bay', makeRecessedPanel(0.58 * S, 0.16 * S, 1.12 * S, 0.05 * S, 0.10 * S, 0.015 * S, { upAxis: '-y' }), matTrim);
    noseGearBay.position.set(0, L.bellyY + 0.08 * S, L.noseGearZ);
    fuselagePivot.add(noseGearBay);

    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, L.bellyY + 0.08 * S, L.noseGearZ], {
        role: 'landing_gear_retract', axes: ['x'], limitsDeg: { x: [0, 88] }
    }));
    const noseDropY = L.bellyY + 0.08 * S - L.rWheelNose;
    makeStrutBetween('nose_oleo_upper', [0, 0.04 * S, 0], [0, -noseDropY * 0.56, 0], 0.072 * S, matMetal, { parent: gearFrontPivot });
    makeStrutBetween('nose_oleo_piston', [0, -noseDropY * 0.50, 0], [0, -noseDropY + 0.04 * S, 0], 0.048 * S, matChrome, { parent: gearFrontPivot });
    makeStrutBetween('nose_drag_brace', [0, -0.02 * S, -0.34 * S], [0, -noseDropY * 0.52, -0.02 * S], 0.036 * S, matTrim, { parent: gearFrontPivot });
    const taxiLight = makeMesh('nose_taxi_light', makeRoundedBox(0.14 * S, 0.11 * S, 0.08 * S, 0.025 * S, 1, 2.4), matLightWhite, false);
    taxiLight.position.set(0, -noseDropY * 0.44, 0.09 * S);
    gearFrontPivot.add(taxiLight);

    const steerFrontPivot = markNamedPart(mountPivotAtLocal('steer_front_pivot', gearFrontPivot, [0, -noseDropY, 0], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-38, 38] }
    }));
    makeStrutBetween('nose_axle_yoke', [-0.22 * S, 0, 0], [0.22 * S, 0, 0], 0.038 * S, matMetal, { parent: steerFrontPivot });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wNosePivot = mountPivotAtLocal(`wheel_front_${side}_pivot`, steerFrontPivot, [sgn * 0.21 * S, 0, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        });
        buildVehicleWheel(`wheel_nose_${side}`, wNosePivot, {
            scale: S, wheelR: L.rWheelNose, tireW: L.tireWNose, side
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
    }

    const mainDropY = L.bellyY + 0.06 * S - L.rWheelMain;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gearMainPivot = markNamedPart(mountPivotAtLocal(`gear_main_${side}_pivot`, fuselagePivot, [sgn * L.mainGearTrackX, L.bellyY + 0.06 * S, L.mainGearZ], {
            role: 'landing_gear_retract', axes: ['x'], limitsDeg: { x: [0, 85] }
        }));
        makeStrutBetween(`main_oleo_upper_${side}`, [0, 0.08 * S, 0], [0, -mainDropY * 0.56, 0], 0.092 * S, matMetal, { parent: gearMainPivot });
        makeStrutBetween(`main_oleo_piston_${side}`, [0, -mainDropY * 0.50, 0], [0, -mainDropY + 0.04 * S, 0], 0.064 * S, matChrome, { parent: gearMainPivot });
        makeStrutBetween(`main_side_brace_${side}`, [-sgn * 0.34 * S, 0.08 * S, 0], [0, -mainDropY * 0.48, 0], 0.042 * S, matTrim, { parent: gearMainPivot });
        const bogieBeam = makeMesh(`main_bogie_beam_${side}`, makeRoundedBox(0.14 * S, 0.11 * S, 1.04 * S, 0.025 * S, 2, 2.5), matTrim);
        bogieBeam.position.set(0, -mainDropY, 0);
        gearMainPivot.add(bogieBeam);

        for (const [bIdx, dz] of [0.42 * S, -0.42 * S].entries()) {
            makeStrutBetween(`main_axle_${side}${bIdx + 1}`, [-0.14 * S, -mainDropY, dz], [0.14 * S, -mainDropY, dz], 0.044 * S, matMetal, { parent: gearMainPivot });
            const wMainPivot = mountPivotAtLocal(`wheel_m${side}${bIdx + 1}_pivot`, gearMainPivot, [sgn * 0.16 * S, -mainDropY, dz], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_main_${side}${bIdx + 1}`, wMainPivot, {
                scale: S, wheelR: L.rWheelMain, tireW: L.tireWMain, side
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }

    mountSurfaceDecal('livery_flank_l', fuselageMesh, decalSideLivery, [2.85 * S, 0.88 * S], {
        face: '+x', offsetUV: [-0.35 * S, 0.10 * S], surfaceOffset: 0.005, conformToSurface: 'auto', parent: fuselagePivot
    });
    mountSurfaceDecal('livery_flank_r', fuselageMesh, decalSideLivery, [2.85 * S, 0.88 * S], {
        face: '-x', offsetUV: [0.35 * S, 0.10 * S], surfaceOffset: 0.005, conformToSurface: 'auto', parent: fuselagePivot
    });
    mountSurfaceDecal('tail_emblem_l', vFinMesh, decalTailEmblem, [0.76 * S, 0.76 * S], {
        face: '+x', offsetUV: [0.0, 0.08 * S], surfaceOffset: 0.005, conformToSurface: 'auto', parent: fuselagePivot
    });
    mountSurfaceDecal('tail_emblem_r', vFinMesh, decalTailEmblem, [0.76 * S, 0.76 * S], {
        face: '-x', offsetUV: [0.0, 0.08 * S], surfaceOffset: 0.005, conformToSurface: 'auto', parent: fuselagePivot
    });

    addSocket('driver_seat', fuselagePivot, [0.30 * S, 2.34 * S, 3.22 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', fuselagePivot, [0, 1.24 * S, -1.55 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', fuselagePivot, [0, 1.24 * S, 0.25 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_fuselage', type: 'box', parentNode: fuselagePivot,
        center: [0, 2.08 * S, -0.10 * S], halfExtents: [1.22 * S, 1.15 * S, 5.25 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_wing_l', type: 'box', parentNode: fuselagePivot,
        center: [L.wingHalfSpan * 0.54, 2.82 * S, -0.26 * S], rot: [0, -0.26, -0.06],
        halfExtents: [L.wingHalfSpan * 0.48, 0.36 * S, 0.96 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_wing_r', type: 'box', parentNode: fuselagePivot,
        center: [-L.wingHalfSpan * 0.54, 2.82 * S, -0.26 * S], rot: [0, 0.26, 0.06],
        halfExtents: [L.wingHalfSpan * 0.48, 0.36 * S, 0.96 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_tail_fin', type: 'box', parentNode: fuselagePivot,
        center: [0, 4.08 * S, -4.46 * S], halfExtents: [0.28 * S, 1.25 * S, 1.05 * S], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            wheelRadius: Number(L.rWheelMain.toFixed(4)),
            wheelbase: Number((L.noseGearZ - L.mainGearZ).toFixed(4)),
            engineCount: propCountPerWing * 2
        }
    });
}