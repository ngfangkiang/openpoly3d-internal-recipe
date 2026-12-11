// Asset: airport_passenger_jet | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Stylized Commercial Airliner
export const meta = {
    id: 'airport_passenger_jet',
    name: 'Airport Passenger Jet',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'passenger_transport', 'openable_cabin_door', 'retractable_gear'],
    sceneTags: ['aircraft', 'jet', 'airliner', 'airport', 'commercial', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'skyline_blue', options: ['skyline_blue', 'crimson_flagship', 'emerald_charter'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fuselageLength: { type: 'number', group: 'proportion', default: 7.6, min: 6.6, max: 8.8, step: 0.2 },
        hasWinglets: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Skyline Blue', values: { colorway: 'skyline_blue', accentColor: '', fuselageLength: 7.6, hasWinglets: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Regional Charter', values: { colorway: 'emerald_charter', accentColor: '', fuselageLength: 6.6, hasWinglets: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Flagship Boarding', values: { colorway: 'crimson_flagship', accentColor: '', fuselageLength: 8.8, hasWinglets: true, openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Departure', values: { colorway: 'skyline_blue', accentColor: '#00E5FF', fuselageLength: 7.8, hasWinglets: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Classic Wingtip Open', values: { colorway: 'crimson_flagship', accentColor: '#FF9E2C', fuselageLength: 7.2, hasWinglets: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['airport_control_tower', 'airport_baggage_tractor', 'airport_boarding_bridge', 'airport_fuel_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['skyline_blue', 'crimson_flagship', 'emerald_charter'], 'skyline_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fuselageLength = clamp(options.fuselageLength, 6.6, 8.8, 7.6);
    const hasWinglets = options.hasWinglets !== undefined ? Boolean(options.hasWinglets) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, fuselageLength, hasWinglets, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        skyline_blue: { body: '#EEF5FB', belly: '#CFD8E3', livery: '#2359B8', stripe: '#38A3E8', trim: '#2A313D', code: 'SKY-320', label: 'SKYLINE AIR' },
        crimson_flagship: { body: '#F4F2EE', belly: '#D4D0C8', livery: '#B8293A', stripe: '#D4A24C', trim: '#262A32', code: 'FLG-787', label: 'AERO CROWN' },
        emerald_charter: { body: '#F0F6F2', belly: '#CBD8D1', livery: '#1E7A50', stripe: '#F0A830', trim: '#252E2B', code: 'EMR-220', label: 'EMERALD JET' }
    };
    const pal = PALETTES[colorway] || PALETTES.skyline_blue;
    const stripeHex = resolveHex(accentColor, pal.stripe);

    const bodyLen = fuselageLength * S;
    const halfL = bodyLen * 0.5;
    const wingSpan = bodyLen * 0.96;
    const halfSpan = wingSpan * 0.5;
    const rFuselageX = 0.64 * S;
    const rFuselageY = 0.70 * S;
    const fuselageCenterY = 1.44 * S;

    const L = strictLayout({
        S, bodyLen, halfL, wingSpan, halfSpan,
        rFuselageX, rFuselageY, fuselageCenterY,
        bellyY: fuselageCenterY - rFuselageY,
        crownY: fuselageCenterY + rFuselageY,
        wingRootY: fuselageCenterY - 0.34 * S,
        wingRootZ: 0.48 * S,
        wingTipY: fuselageCenterY - 0.04 * S,
        wingTipZ: -0.92 * S,
        engineX: 1.44 * S,
        engineY: 0.80 * S,
        engineZ: 0.56 * S,
        rEngine: 0.34 * S,
        rWheelFront: 0.16 * S,
        rWheelMain: 0.21 * S,
        tireWFront: 0.11 * S,
        tireWMain: 0.14 * S,
        noseGearZ: halfL * 0.66,
        mainGearZ: -0.18 * S,
        mainGearX: 1.12 * S,
        doorZ: halfL * 0.44,
        tailBaseZ: -halfL * 0.64,
        tailTopY: fuselageCenterY + 2.26 * S,
        hasWinglets
    });

    const matBody = makeMat('mat_jet_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.24, metalness: 0.12,
        hdrClearcoat: 0.78, hdrClearcoatRoughness: 0.14, microKind: 'panel_lines'
    });
    const matBelly = makeMat('mat_jet_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.34, metalness: 0.28, hdrMetalness: 0.62, microKind: 'panel_lines'
    });
    const matLivery = makeMat('mat_jet_livery', 'cloth_accent', {
        color: pal.livery, roughness: 0.26, metalness: 0.14, hdrClearcoat: 0.72
    });
    const matStripe = makeMat('mat_jet_stripe', 'cloth_accent', {
        color: stripeHex, roughness: 0.26, metalness: 0.16, hdrClearcoat: 0.70
    });
    const matTrim = makeMat('mat_jet_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_jet_metal', 'metal_hardware', {
        color: '#C6D1DC', roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92
    });
    const matDarkMetal = makeMat('mat_jet_dark_metal', 'metal_hardware', {
        color: '#3D4550', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matTire = makeMat('mat_jet_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_jet_rim', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matCockpitGlass = makeMat('mat_jet_cockpit_glass', 'glass_clear', {
        color: '#20364A', roughness: 0.08, metalness: 0.28, transparent: true, opacity: 0.84,
        side: THREE.FrontSide, depthWrite: false,
        dayEmissive: '#112233', dayEmissiveIntensity: 0.05,
        nightEmissive: '#38A3E8', nightEmissiveIntensity: 0.45, nightUseAccent: false
    });
    const matCabinWin = makeMat('mat_jet_cabin_win', 'emissive_core', {
        color: '#25394D', roughness: 0.12, metalness: 0.18,
        emissive: '#FFB84D', emissiveIntensity: nightMode ? 1.35 : 0.06,
        dayEmissive: '#223344', dayEmissiveIntensity: 0.06,
        nightEmissive: '#FFB84D', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });
    const matLandingLight = makeMat('mat_jet_landing_light', 'emissive_core', {
        color: '#F2FAFF', roughness: 0.10, metalness: 0.05,
        emissive: '#E6F7FF', emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: '#E6F7FF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#E6F7FF', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matNavRed = makeMat('mat_jet_nav_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.30,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_jet_nav_green', 'emissive_core', {
        color: '#22E568', roughness: 0.14, metalness: 0.05,
        emissive: '#22E568', emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#22E568', dayEmissiveIntensity: 0.30,
        nightEmissive: '#22E568', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });

    const decalLivery = makeCanvasDecal('decal_jet_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.livery;
        ctx.fillRect(0, h * 0.56, w, h * 0.24);
        ctx.fillStyle = stripeHex;
        ctx.fillRect(0, h * 0.80, w, h * 0.10);
        ctx.fillStyle = pal.livery;
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.label, 28, h * 0.32, w * 0.62);
        ctx.fillStyle = '#334155';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'right';
        ctx.fillText(pal.code, w - 24, h * 0.34, w * 0.30);
    }, { width: 512, height: 160, roughness: 0.28, metalness: 0.08 });

    const decalTail = makeCanvasDecal('decal_jet_tail', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = stripeHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.82);
        ctx.lineTo(w * 0.56, h * 0.16);
        ctx.lineTo(w * 0.86, h * 0.16);
        ctx.lineTo(w * 0.44, h * 0.82);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(w * 0.28, h * 0.82);
        ctx.lineTo(w * 0.62, h * 0.30);
        ctx.lineTo(w * 0.78, h * 0.30);
        ctx.lineTo(w * 0.46, h * 0.82);
        ctx.closePath();
        ctx.fill();
    }, { width: 512, height: 512, roughness: 0.26, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.skyline_blue;
        const sx = rHex(applied.accentColor, p.stripe);
        if (matByName.mat_jet_body) matByName.mat_jet_body.color.set(p.body);
        if (matByName.mat_jet_belly) matByName.mat_jet_belly.color.set(p.belly);
        if (matByName.mat_jet_livery) matByName.mat_jet_livery.color.set(p.livery);
        if (matByName.mat_jet_stripe) matByName.mat_jet_stripe.color.set(sx);
        if (matByName.mat_jet_cabin_win) {
            setDayEmissive(matByName.mat_jet_cabin_win, '#223344', 0.06);
            setNightEmissive(matByName.mat_jet_cabin_win, '#FFB84D', 1.35);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-25, 25] }
    }));

    const fuselagePts = [
        [0, L.fuselageCenterY + 0.26 * S, -L.halfL],
        [0, L.fuselageCenterY + 0.18 * S, -L.halfL * 0.82],
        [0, L.fuselageCenterY + 0.04 * S, -L.halfL * 0.52],
        [0, L.fuselageCenterY, -L.halfL * 0.22],
        [0, L.fuselageCenterY, L.halfL * 0.48],
        [0, L.fuselageCenterY - 0.05 * S, L.halfL * 0.72],
        [0, L.fuselageCenterY - 0.16 * S, L.halfL * 0.88],
        [0, L.fuselageCenterY - 0.24 * S, L.halfL * 0.96],
        [0, L.fuselageCenterY - 0.26 * S, L.halfL]
    ];
    const fuselageStations = [
        { t: 0.00, profile: 'circle', scaleX: 0.10 * S, scaleY: 0.11 * S },
        { t: 0.10, profile: 'circle', scaleX: 0.28 * S, scaleY: 0.32 * S },
        { t: 0.26, profile: 'circle', scaleX: 0.56 * S, scaleY: 0.62 * S },
        { t: 0.40, profile: 'circle', scaleX: L.rFuselageX, scaleY: L.rFuselageY },
        { t: 0.74, profile: 'circle', scaleX: L.rFuselageX, scaleY: L.rFuselageY },
        { t: 0.86, profile: 'circle', scaleX: 0.52 * S, scaleY: 0.54 * S },
        { t: 0.94, profile: 'circle', scaleX: 0.31 * S, scaleY: 0.30 * S },
        { t: 0.985, profile: 'circle', scaleX: 0.14 * S, scaleY: 0.13 * S },
        { t: 1.00, profile: 'circle', scaleX: 0.03 * S, scaleY: 0.03 * S }
    ];
    const fuselageGeo = makeLoftSurface(fuselagePts, fuselageStations, {
        tubularSeg: lodSeg(34, 20), radialSeg: lodSeg(22, 14),
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const fuselageMesh = markNamedPart(makeMesh('jet_fuselage', fuselageGeo, matBody));
    fuselagePivot.add(fuselageMesh);
    fuselageGeo.dispose();

    const bellyFairing = makeMesh('wing_belly_fairing', bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, 0.46 * S, 2.55 * S, 0.18 * S, 2, 2.5)), matBelly);
    bellyFairing.position.set(0, L.bellyY + 0.14 * S, 0.12 * S);
    fuselagePivot.add(bellyFairing);

    const apuGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.115 * S, 0.06 * S], [0.085 * S, 0.22 * S], [0.06 * S, 0.22 * S], [0, 0.16 * S]], 12);
    apuGeo.rotateX(-Math.PI * 0.5);
    const apuNozzle = makeMesh('apu_exhaust_nozzle', apuGeo, matDarkMetal);
    apuNozzle.position.set(0, L.fuselageCenterY + 0.26 * S, -L.halfL + 0.03 * S);
    fuselagePivot.add(apuNozzle);
    apuGeo.dispose();

    const noseConeRing = makeMesh('nose_radome_ring', new THREE.TorusGeometry(0.32 * S, 0.012 * S, 6, 18), matTrim);
    noseConeRing.position.set(0, L.fuselageCenterY - 0.15 * S, L.halfL * 0.875);
    fuselagePivot.add(noseConeRing);

    const cockpitFrame = makeMesh('cockpit_visor_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.24 * S, 0.62 * S, 0.07 * S, 2, 2.5)), matTrim);
    cockpitFrame.position.set(0, L.fuselageCenterY + 0.15 * S, L.halfL * 0.72);
    cockpitFrame.rotation.x = 0.24;
    const cockpitGlass = makeMesh('cockpit_windshield', makeRoundedBox(0.86 * S, 0.18 * S, 0.58 * S, 0.055 * S, 2, 2.6), matCockpitGlass, false);
    cockpitGlass.position.set(0, L.fuselageCenterY + 0.158 * S, L.halfL * 0.735);
    cockpitGlass.rotation.x = 0.24;
    const centerMullion = makeMesh('cockpit_center_mullion', makeRoundedBox(0.036 * S, 0.22 * S, 0.08 * S, 0.008 * S, 1, 2.4), matTrim);
    centerMullion.position.set(0, L.fuselageCenterY + 0.15 * S, L.halfL * 0.79);
    centerMullion.rotation.x = 0.34;
    fuselagePivot.add(cockpitFrame, cockpitGlass, centerMullion);

    const winCount = Math.max(8, Math.round(fuselageLength * 1.45));
    const winStartZ = L.halfL * 0.30;
    const winEndZ = -L.halfL * 0.44;
    const winSpanZ = winStartZ - winEndZ;
    const winStripLen = winSpanZ + 0.22 * S;
    const winStripCenterZ = (winStartZ + winEndZ) * 0.5;
    const winGlassGeo = makeRoundedBox(0.036 * S, 0.105 * S, 0.082 * S, 0.022 * S, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strip = makeMesh(`cabin_window_band_${tag}`, makeRoundedBox(0.055 * S, 0.16 * S, winStripLen, 0.02 * S, 1, 2.5), matTrim);
        strip.position.set(sgn * (L.rFuselageX - 0.015 * S), L.fuselageCenterY + 0.10 * S, winStripCenterZ);
        fuselagePivot.add(strip);

        for (let i = 0; i < winCount; i++) {
            const u = winCount > 1 ? i / (winCount - 1) : 0.5;
            const wz = winStartZ - u * winSpanZ;
            const pane = makeMesh(`cabin_win_${tag}_${i + 1}`, winGlassGeo, matCabinWin, false);
            pane.position.set(sgn * (L.rFuselageX + 0.004 * S), L.fuselageCenterY + 0.10 * S, wz);
            fuselagePivot.add(pane);
        }

        const liveryHost = makeMesh(`livery_panel_${tag}`, makeRoundedBox(0.04 * S, 0.36 * S, winStripLen * 0.92, 0.012 * S, 1, 2.4), matBody);
        liveryHost.position.set(sgn * (L.rFuselageX - 0.026 * S), L.fuselageCenterY - 0.14 * S, winStripCenterZ);
        fuselagePivot.add(liveryHost);
        mountSurfaceDecal(`decal_livery_${tag}`, liveryHost, decalLivery, [winStripLen * 0.88, 0.32 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: fuselagePivot
        });
    }
    winGlassGeo.dispose();

    const doorFrameH = 0.62 * S;
    const doorFrameW = 0.34 * S;
    const doorY = L.fuselageCenterY - 0.02 * S;
    const doorRecess = makeMesh('cabin_door_vestibule', makeRecessedPanel(0.16 * S, doorFrameH, doorFrameW, 0.032 * S, 0.13 * S, 0.008 * S, { upAxis: '+x' }), matTrim);
    doorRecess.position.set(L.rFuselageX - 0.06 * S, doorY, L.doorZ);
    fuselagePivot.add(doorRecess);

    const doorPivot = markNamedPart(mountPivotAtLocal('door_cabin_l_pivot', fuselagePivot, [L.rFuselageX + 0.015 * S, doorY, L.doorZ + doorFrameW * 0.5], {
        role: 'cabin_door', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorHost = makeOffsetGroup(doorPivot, 'door_cabin_l_offset', { rot: [0, -openAmount * 1.48, 0] });
    const doorPanel = makeMesh('cabin_door_l_panel', bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, doorFrameH - 0.03 * S, doorFrameW - 0.02 * S, 0.016 * S, 2, 2.5)), matBody);
    doorPanel.position.set(-0.01 * S, 0, -doorFrameW * 0.5);
    const doorStripe = makeMesh('cabin_door_l_stripe', makeRoundedBox(0.062 * S, 0.11 * S, doorFrameW - 0.03 * S, 0.008 * S, 1, 2.4), matLivery);
    doorStripe.position.set(-0.01 * S, -0.14 * S, -doorFrameW * 0.5);
    const doorWindow = makeMesh('cabin_door_l_window', makeRoundedBox(0.066 * S, 0.12 * S, 0.09 * S, 0.02 * S, 1, 2.4), matCabinWin, false);
    doorWindow.position.set(-0.01 * S, 0.12 * S, -doorFrameW * 0.5);
    const doorHandle = makeMesh('cabin_door_l_handle', makeRoundedBox(0.028 * S, 0.035 * S, 0.08 * S, 0.008 * S, 1, 2.4), matMetal);
    doorHandle.position.set(0.02 * S, -0.02 * S, -doorFrameW * 0.72);
    doorHost.add(doorPanel, doorStripe, doorWindow, doorHandle);

    const cargoHatch = makeMesh('cargo_hatch_r', makeRoundedBox(0.04 * S, 0.32 * S, 0.42 * S, 0.015 * S, 1, 2.4), matBelly);
    cargoHatch.position.set(-L.rFuselageX + 0.005 * S, L.fuselageCenterY - 0.24 * S, L.doorZ - 0.18 * S);
    fuselagePivot.add(cargoHatch);

    const vhfGeo = makeBeveledExtrude([[0, 0], [0.22 * S, 0], [0.10 * S, 0.18 * S], [-0.04 * S, 0.18 * S]], 0.026 * S, 0.005 * S, { axis: 'x' });
    const vhfFwd = makeMesh('dorsal_vhf_antenna_fwd', vhfGeo, matBody);
    vhfFwd.position.set(0, L.crownY - 0.02 * S, L.halfL * 0.24);
    const vhfAft = makeMesh('dorsal_vhf_antenna_aft', vhfGeo, matBody);
    vhfAft.position.set(0, L.crownY - 0.02 * S, -L.halfL * 0.28);
    fuselagePivot.add(vhfFwd, vhfAft);
    vhfGeo.dispose();

    const dorsalBeacon = makeMesh('dorsal_beacon_light', makeRoundedBox(0.075 * S, 0.055 * S, 0.11 * S, 0.022 * S, 1, 2.5), matNavRed, false);
    dorsalBeacon.position.set(0, L.crownY + 0.012 * S, L.wingRootZ + 0.12 * S);
    const bellyBeacon = makeMesh('belly_beacon_light', makeRoundedBox(0.075 * S, 0.055 * S, 0.11 * S, 0.022 * S, 1, 2.5), matNavRed, false);
    bellyBeacon.position.set(0, L.bellyY - 0.08 * S, -0.10 * S);
    fuselagePivot.add(dorsalBeacon, bellyBeacon);

    if (L.hasWinglets) {
        const satcom = makeMesh('dorsal_satcom_radome', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.16 * S, 0.88 * S, 0.07 * S, 2, 2.5)), matBody);
        satcom.position.set(0, L.crownY + 0.02 * S, -L.halfL * 0.10);
        fuselagePivot.add(satcom);
    }

    const pylonPts = [
        [0, 0], [0.88 * S, 0], [0.76 * S, 0.34 * S], [-0.22 * S, 0.36 * S], [-0.30 * S, 0.14 * S]
    ];
    const pylonGeo = makeBeveledExtrude(pylonPts, 0.14 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.02 * S });

    const nacelleOuterGeo = makeLatheProfile([
        [0.24 * S, 0.00], [0.33 * S, 0.06 * S], [0.355 * S, 0.24 * S],
        [0.345 * S, 0.62 * S], [0.27 * S, 0.94 * S], [0.21 * S, 0.96 * S],
        [0.21 * S, 0.22 * S], [0.24 * S, 0.00]
    ], lodSeg(20, 14));
    nacelleOuterGeo.rotateX(Math.PI * 0.5);

    const intakeLipGeo = makeLatheProfile([
        [0.23 * S, 0.00], [0.325 * S, 0.02 * S], [0.34 * S, 0.11 * S],
        [0.25 * S, 0.11 * S], [0.23 * S, 0.00]
    ], lodSeg(20, 14));
    intakeLipGeo.rotateX(Math.PI * 0.5);

    const exhaustConeGeo = makeLatheProfile([
        [0, 0], [0.18 * S, 0], [0.16 * S, 0.20 * S], [0.06 * S, 0.42 * S], [0, 0.46 * S]
    ], 14);
    exhaustConeGeo.rotateX(-Math.PI * 0.5);

    const spinnerGeo = makeLatheProfile([
        [0, 0], [0.10 * S, 0], [0.08 * S, 0.09 * S], [0.03 * S, 0.18 * S], [0, 0.21 * S]
    ], 12);
    spinnerGeo.rotateX(Math.PI * 0.5);

    const fanBladeGeo = makeRoundedBox(0.055 * S, 0.21 * S, 0.018 * S, 0.006 * S, 1, 2.4);
    const flapTrackGeo = makeRoundedBox(0.085 * S, 0.095 * S, 0.52 * S, 0.032 * S, 1, 2.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPts = [
            [sgn * 0.52 * S, L.wingRootY, L.wingRootZ],
            [sgn * 1.48 * S, L.wingRootY + 0.08 * S, L.wingRootZ - 0.34 * S],
            [sgn * L.halfSpan, L.wingTipY, L.wingTipZ]
        ];
        const wingStations = [
            { t: 0.0, profile: 'airfoil', chord: 1.56 * S, thickness: 0.22 * S },
            { t: 0.38, profile: 'airfoil', chord: 1.12 * S, thickness: 0.16 * S },
            { t: 1.0, profile: 'airfoil', chord: 0.48 * S, thickness: 0.075 * S }
        ];
        const wingGeo = makeLoftSurface(wingPts, wingStations, {
            tubularSeg: lodSeg(14, 10), radialSeg: lodSeg(14, 10),
            normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        });
        const wingMesh = markNamedPart(makeMesh(`main_wing_${side}`, wingGeo, matBody));
        fuselagePivot.add(wingMesh);
        wingGeo.dispose();

        for (let f = 0; f < 3; f++) {
            const u = 0.26 + f * 0.22;
            const fx = sgn * (0.52 * S + u * (L.halfSpan - 0.52 * S));
            const fy = L.wingRootY + u * (L.wingTipY - L.wingRootY) - 0.075 * S;
            const fz = L.wingRootZ + u * (L.wingTipZ - L.wingRootZ) - 0.46 * S * (1 - u * 0.45);
            const canoe = makeMesh(`flap_track_fairing_${side}_${f + 1}`, flapTrackGeo, matBelly);
            canoe.position.set(fx, fy, fz);
            fuselagePivot.add(canoe);
        }

        const ailX = sgn * (L.halfSpan * 0.72);
        const ailY = L.wingRootY + 0.72 * (L.wingTipY - L.wingRootY);
        const ailZ = L.wingRootZ + 0.72 * (L.wingTipZ - L.wingRootZ) - 0.36 * S;
        const ailPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot, [ailX, ailY, ailZ], {
            role: 'control_surface', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 25] }
        }));
        const ailHost = makeOffsetGroup(ailPivot, `aileron_${side}_offset`, { rot: [0, sgn * 0.36, sgn * 0.07] });
        const ailBlade = makeMesh(`aileron_blade_${side}`, makeRoundedBox(0.86 * S, 0.045 * S, 0.22 * S, 0.012 * S, 1, 2.4), matBelly);
        ailBlade.position.set(0, 0, -0.10 * S);
        ailHost.add(ailBlade);

        const navMat = side === 'l' ? matNavRed : matNavGreen;
        if (L.hasWinglets) {
            const wlPts = [
                [sgn * (L.halfSpan - 0.04 * S), L.wingTipY - 0.01 * S, L.wingTipZ],
                [sgn * (L.halfSpan + 0.14 * S), L.wingTipY + 0.28 * S, L.wingTipZ - 0.16 * S],
                [sgn * (L.halfSpan + 0.24 * S), L.wingTipY + 0.64 * S, L.wingTipZ - 0.34 * S]
            ];
            const wlStations = [
                { t: 0.0, profile: 'airfoil', chord: 0.46 * S, thickness: 0.068 * S },
                { t: 0.45, profile: 'airfoil', chord: 0.34 * S, thickness: 0.052 * S },
                { t: 1.0, profile: 'airfoil', chord: 0.18 * S, thickness: 0.032 * S }
            ];
            const wlGeo = makeLoftSurface(wlPts, wlStations, {
                tubularSeg: 8, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
            });
            fuselagePivot.add(makeMesh(`winglet_${side}`, wlGeo, matLivery));
            wlGeo.dispose();
        }
        const tipNav = makeMesh(`wingtip_nav_${side}`, makeRoundedBox(0.07 * S, 0.055 * S, 0.14 * S, 0.018 * S, 1, 2.5), navMat, false);
        tipNav.position.set(sgn * (L.halfSpan + 0.02 * S), L.wingTipY + 0.01 * S, L.wingTipZ + 0.14 * S);
        fuselagePivot.add(tipNav);

        const landLight = makeMesh(`wing_landing_light_${side}`, makeRoundedBox(0.16 * S, 0.075 * S, 0.06 * S, 0.016 * S, 1, 2.5), matLandingLight, false);
        landLight.position.set(sgn * 0.78 * S, L.wingRootY + 0.01 * S, L.wingRootZ + 0.66 * S);
        fuselagePivot.add(landLight);

        const pylon = makeMesh(`engine_pylon_${side}`, pylonGeo, matBelly);
        pylon.position.set(sgn * L.engineX, L.engineY + 0.18 * S, L.engineZ - 0.42 * S);
        fuselagePivot.add(pylon);

        const nacGroup = makeGroup(`engine_nacelle_${side}`);
        nacGroup.position.set(sgn * L.engineX, L.engineY, L.engineZ);
        const cowl = markNamedPart(makeMesh(`engine_cowl_${side}`, nacelleOuterGeo, matBody));
        cowl.position.set(0, 0, -0.46 * S);
        const cowlRing = makeMesh(`engine_intake_lip_${side}`, intakeLipGeo, matMetal);
        cowlRing.position.set(0, 0, 0.42 * S);
        const cowlStripe = makeMesh(`engine_livery_band_${side}`, new THREE.TorusGeometry(0.352 * S, 0.016 * S, 6, 18), matLivery);
        cowlStripe.position.set(0, 0, 0.18 * S);
        const coreCone = makeMesh(`engine_exhaust_cone_${side}`, exhaustConeGeo, matDarkMetal);
        coreCone.position.set(0, 0, -0.46 * S);
        nacGroup.add(cowl, cowlRing, cowlStripe, coreCone);
        fuselagePivot.add(nacGroup);

        const fanPivot = markNamedPart(mountPivotAtLocal(`engine_fan_${side}_pivot`, fuselagePivot, [sgn * L.engineX, L.engineY, L.engineZ + 0.24 * S], {
            role: 'rotor_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 140, spinAxis: 'z' }
        }));
        const spinner = makeMesh(`engine_spinner_${side}`, spinnerGeo, matDarkMetal);
        fanPivot.add(spinner);
        for (let b = 0; b < 10; b++) {
            const ang = (b / 10) * Math.PI * 2;
            const bHolder = makeGroup(`fan_blade_holder_${side}_${b}`);
            bHolder.rotation.z = ang;
            const blade = makeMesh(`fan_blade_${side}_${b}`, fanBladeGeo, matMetal);
            blade.position.set(0, 0.14 * S, 0.01 * S);
            blade.rotation.y = 0.48;
            bHolder.add(blade);
            fanPivot.add(bHolder);
        }

        const hStabPts = [
            [sgn * 0.18 * S, L.fuselageCenterY + 0.18 * S, -L.halfL * 0.78],
            [sgn * 1.48 * S, L.fuselageCenterY + 0.28 * S, -L.halfL * 0.96]
        ];
        const hStabStations = [
            { t: 0.0, profile: 'airfoil', chord: 0.92 * S, thickness: 0.11 * S },
            { t: 1.0, profile: 'airfoil', chord: 0.36 * S, thickness: 0.048 * S }
        ];
        const hStabGeo = makeLoftSurface(hStabPts, hStabStations, {
            tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        });
        fuselagePivot.add(makeMesh(`horiz_stabilizer_${side}`, hStabGeo, matBody));
        hStabGeo.dispose();
    }
    pylonGeo.dispose();
    nacelleOuterGeo.dispose();
    intakeLipGeo.dispose();
    exhaustConeGeo.dispose();
    spinnerGeo.dispose();
    fanBladeGeo.dispose();
    flapTrackGeo.dispose();

    const vFinPts = [
        [0, L.fuselageCenterY + 0.42 * S, L.tailBaseZ],
        [0, L.fuselageCenterY + 1.38 * S, L.tailBaseZ - 0.56 * S],
        [0, L.tailTopY, L.tailBaseZ - 1.06 * S]
    ];
    const vFinStations = [
        { t: 0.0, profile: 'airfoil', chord: 1.54 * S, thickness: 0.18 * S },
        { t: 0.5, profile: 'airfoil', chord: 1.08 * S, thickness: 0.13 * S },
        { t: 1.0, profile: 'airfoil', chord: 0.62 * S, thickness: 0.075 * S }
    ];
    const vFinGeo = makeLoftSurface(vFinPts, vFinStations, {
        tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const vFinMesh = markNamedPart(makeMesh('vertical_stabilizer', vFinGeo, matLivery));
    fuselagePivot.add(vFinMesh);
    vFinGeo.dispose();

    for (const sgn of [-1, 1]) {
        mountSurfaceDecal(`decal_tail_emblem_${sgn > 0 ? 'l' : 'r'}`, vFinMesh, decalTail, [0.64 * S, 0.72 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005, offsetUV: [0, 0.06 * S],
            conformToSurface: 'auto', parent: fuselagePivot
        });
    }

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, L.fuselageCenterY + 1.32 * S, L.tailBaseZ - 1.06 * S], {
        role: 'control_surface', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const rudderHost = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [-0.34, 0, 0] });
    const rudderBlade = makeMesh('rudder_blade', makeRoundedBox(0.068 * S, 1.48 * S, 0.34 * S, 0.016 * S, 1, 2.5), matStripe);
    rudderBlade.position.set(0, 0, -0.14 * S);
    rudderHost.add(rudderBlade);

    const makeAirWheel = (name, rW, tW, parent, xOff) => {
        const grp = makeGroup(name);
        grp.position.set(xOff, 0, 0);
        const tireGeo = makeLatheProfile([
            [rW * 0.48, -tW * 0.48], [rW * 0.92, -tW * 0.48], [rW, -tW * 0.30],
            [rW, tW * 0.30], [rW * 0.92, tW * 0.48], [rW * 0.48, tW * 0.48], [rW * 0.48, -tW * 0.48]
        ], lodSeg(16, 12));
        tireGeo.rotateZ(Math.PI * 0.5);
        const rimGeo = makeLatheProfile([
            [0, -tW * 0.40], [rW * 0.52, -tW * 0.40], [rW * 0.52, tW * 0.40], [0, tW * 0.40]
        ], 12);
        rimGeo.rotateZ(Math.PI * 0.5);
        grp.add(makeMesh(`${name}_tire`, tireGeo, matTire), makeMesh(`${name}_rim`, rimGeo, matRim));
        tireGeo.dispose();
        rimGeo.dispose();
        parent.add(grp);
        return grp;
    };

    const nosePivotY = L.bellyY + 0.10 * S;
    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, nosePivotY, L.noseGearZ], {
        role: 'landing_gear', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-90, 0] }
    }));
    const noseDrop = nosePivotY - L.rWheelFront;
    makeStrutBetween('nose_oleo_upper', [0, 0.04 * S, 0], [0, -noseDrop * 0.62, 0], [0.052 * S, 0.046 * S], matBelly, { parent: gearFrontPivot });
    makeStrutBetween('nose_oleo_piston', [0, -noseDrop * 0.55, 0], [0, -noseDrop + 0.04 * S, 0], 0.036 * S, matMetal, { parent: gearFrontPivot });
    makeStrutBetween('nose_drag_brace', [0, -noseDrop * 0.52, 0], [0, -0.02 * S, 0.24 * S], 0.024 * S, matDarkMetal, { parent: gearFrontPivot });
    makeStrutBetween('nose_axle_bar', [-0.11 * S, -noseDrop, 0], [0.11 * S, -noseDrop, 0], 0.028 * S, matDarkMetal, { parent: gearFrontPivot });

    const noseTaxiLight = makeMesh('nose_taxi_light', makeRoundedBox(0.08 * S, 0.05 * S, 0.05 * S, 0.014 * S, 1, 2.5), matLandingLight, false);
    noseTaxiLight.position.set(0, -noseDrop * 0.46, 0.055 * S);
    gearFrontPivot.add(noseTaxiLight);

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', gearFrontPivot, [0, -noseDrop, 0], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    makeAirWheel('wheel_front_l', L.rWheelFront, L.tireWFront, wheelFrontPivot, 0.095 * S);
    makeAirWheel('wheel_front_r', L.rWheelFront, L.tireWFront, wheelFrontPivot, -0.095 * S);

    for (const sgn of [-1, 1]) {
        const doorBay = makeMesh(`nose_gear_door_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.028 * S, 0.22 * S, 0.38 * S, 0.008 * S, 1, 2.4), matBelly);
        doorBay.position.set(sgn * 0.16 * S, L.bellyY - 0.06 * S, L.noseGearZ);
        fuselagePivot.add(doorBay);
    }

    const mainPivotY = L.wingRootY - 0.02 * S;
    const mainDrop = mainPivotY - L.rWheelMain;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * L.mainGearX, mainPivotY, L.mainGearZ], {
            role: 'landing_gear', order: 'XYZ', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-90, 0] : [0, 90] }
        }));
        makeStrutBetween(`main_oleo_upper_${side}`, [0, 0.05 * S, 0], [0, -mainDrop * 0.60, 0], [0.062 * S, 0.054 * S], matBelly, { parent: gPivot });
        makeStrutBetween(`main_oleo_piston_${side}`, [0, -mainDrop * 0.54, 0], [0, -mainDrop + 0.04 * S, 0], 0.044 * S, matMetal, { parent: gPivot });
        makeStrutBetween(`main_side_brace_${side}`, [0, -mainDrop * 0.55, 0], [-sgn * 0.36 * S, -0.04 * S, 0], 0.028 * S, matDarkMetal, { parent: gPivot });
        makeStrutBetween(`main_axle_bar_${side}`, [-0.15 * S, -mainDrop, 0], [0.15 * S, -mainDrop, 0], 0.036 * S, matDarkMetal, { parent: gPivot });

        const gearDoor = makeMesh(`main_gear_door_${side}`, makeRoundedBox(0.032 * S, 0.44 * S, 0.28 * S, 0.01 * S, 1, 2.4), matBelly);
        gearDoor.position.set(sgn * 0.10 * S, -mainDrop * 0.36, 0);
        gPivot.add(gearDoor);

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, gPivot, [0, -mainDrop, 0], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        makeAirWheel(`wheel_${side}_in`, L.rWheelMain, L.tireWMain, wPivot, -sgn * 0.13 * S);
        makeAirWheel(`wheel_${side}_out`, L.rWheelMain, L.tireWMain, wPivot, sgn * 0.13 * S);
    }

    addSocket('driver_seat', fuselagePivot, [0, L.fuselageCenterY - 0.10 * S, L.halfL * 0.66], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_1', fuselagePivot, [L.engineX, L.engineY, L.engineZ - 0.88 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', fuselagePivot, [-L.engineX, L.engineY, L.engineZ - 0.88 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addCollider({ name: 'col_fuselage', type: 'box', parentNode: fuselagePivot, center: [0, L.fuselageCenterY, 0], halfExtents: [L.rFuselageX, L.rFuselageY, L.halfL], layer: 'vehicle' });
    addCollider({ name: 'col_wing_l', type: 'box', parentNode: fuselagePivot, center: [L.halfSpan * 0.54, L.wingRootY + 0.12 * S, -0.18 * S], rot: [0, 0.38, 0.08], halfExtents: [L.halfSpan * 0.46, 0.14 * S, 0.58 * S], layer: 'vehicle' });
    addCollider({ name: 'col_wing_r', type: 'box', parentNode: fuselagePivot, center: [-L.halfSpan * 0.54, L.wingRootY + 0.12 * S, -0.18 * S], rot: [0, -0.38, -0.08], halfExtents: [L.halfSpan * 0.46, 0.14 * S, 0.58 * S], layer: 'vehicle' });
    addCollider({ name: 'col_tail_fin', type: 'box', parentNode: fuselagePivot, center: [0, L.fuselageCenterY + 1.32 * S, L.tailBaseZ - 0.52 * S], halfExtents: [0.14 * S, 0.96 * S, 0.72 * S], layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            wheelRadius: Number(L.rWheelMain.toFixed(4)),
            wheelbase: Number((L.noseGearZ - L.mainGearZ).toFixed(4))
        }
    });
}