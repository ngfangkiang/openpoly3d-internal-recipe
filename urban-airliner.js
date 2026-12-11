// Asset: urban_airliner | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Single-Root Fuselage Hierarchy
// Stylized Hero Short-Haul Commercial Jetliner with Swept Airfoils, Turbofans, Retractable Tricycle Gear & Openable Boarding Door

export const meta = {
    id: 'urban_airliner',
    name: 'Urban Airliner',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 7.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flyable_aircraft', 'openable_doors', 'retractable_gear'],
    sceneTags: ['aircraft', 'airliner', 'airport', 'urban', 'commercial_jet', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_sky', options: ['metro_sky', 'sunset_express', 'midnight_cargo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fuselageLength: { type: 'number', group: 'proportion', default: 12.8, min: 11.2, max: 14.4, step: 0.8 },
        hasWinglets: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Metro Sky Jet', values: { colorway: 'metro_sky', accentColor: '', fuselageLength: 12.8, hasWinglets: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Regional Hopper', values: { colorway: 'sunset_express', accentColor: '', fuselageLength: 11.2, hasWinglets: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Stretched Boarding', values: { colorway: 'metro_sky', accentColor: '', fuselageLength: 14.4, hasWinglets: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Freighter', values: { colorway: 'midnight_cargo', accentColor: '#00E5FF', fuselageLength: 12.8, hasWinglets: false, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunset Charter Open', values: { colorway: 'sunset_express', accentColor: '#FF9E2C', fuselageLength: 13.6, hasWinglets: true, openAmount: 0.5, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['airport_control_tower', 'airport_baggage_tug', 'airport_boarding_bridge', 'urban_commuter_heli'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        buildVehicleWheel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_sky', 'sunset_express', 'midnight_cargo'], 'metro_sky');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fuselageLength = clamp(options.fuselageLength, 11.2, 14.4, 12.8);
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
        metro_sky: {
            body: '#EEF5FB', belly: '#CFD8E3', livery: '#2F6FD6', accent: '#00E5FF',
            trim: '#2B313B', metal: '#B8C4D0', darkMetal: '#3E4652', cabinGlow: '#FFE4A8', code: 'MY-801'
        },
        sunset_express: {
            body: '#FFF6E5', belly: '#D6D0C6', livery: '#C93B4B', accent: '#FF9E2C',
            trim: '#2D2928', metal: '#C4C9CE', darkMetal: '#433F3E', cabinGlow: '#FFD993', code: 'SE-420'
        },
        midnight_cargo: {
            body: '#323A46', belly: '#232831', livery: '#D4A24C', accent: '#00E5FF',
            trim: '#1A1E24', metal: '#9AA6B4', darkMetal: '#2E343E', cabinGlow: '#7CE8FF', code: 'MC-907'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_sky;
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        length: fuselageLength * S,
        halfL: fuselageLength * 0.5 * S,
        rFuselage: 1.06 * S,
        fuselageCenterY: 2.12 * S,
        halfSpan: 5.75 * S,
        wingRootY: 1.72 * S,
        wingRootZ: 0.48 * S,
        rEngine: 0.54 * S,
        engineX: 2.38 * S,
        engineY: 1.32 * S,
        engineZ: 0.72 * S,
        rWheelMain: 0.34 * S,
        tireWMain: 0.24 * S,
        rWheelNose: 0.24 * S,
        tireWNose: 0.17 * S,
        noseGearZ: fuselageLength * 0.35 * S,
        mainGearZ: -0.34 * S,
        mainGearX: 1.32 * S,
        finBaseY: 2.86 * S,
        finHeight: 2.52 * S,
        finBaseZ: -fuselageLength * 0.31 * S,
        finTopZ: -fuselageLength * 0.46 * S,
        doorZ: fuselageLength * 0.26 * S,
        doorY: 2.14 * S
    });

    const matBody = makeMat('mat_jet_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.24, metalness: 0.14,
        hdrClearcoat: 0.78, microKind: 'panel_lines'
    });
    const matBelly = makeMat('mat_jet_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.34, metalness: 0.24, microKind: 'panel_lines'
    });
    const matLivery = makeMat('mat_jet_livery', 'cloth_accent', {
        color: pal.livery, roughness: 0.26, metalness: 0.14, hdrClearcoat: 0.65
    });
    const matTrim = makeMat('mat_jet_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_jet_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_jet_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matTire = makeMat('mat_jet_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_jet_rim', 'metal_hardware', {
        color: '#C6D0DA', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_jet_rotor', 'metal_hardware', {
        color: '#6A727E', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_jet_caliper', 'primary_surface', {
        color: pal.livery, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_jet_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.18,
        transparent: true, opacity: 0.58, side: THREE.FrontSide, depthWrite: false
    });
    const matCabinGlow = makeMat('mat_jet_cabin_glow', 'emissive_core', {
        color: pal.cabinGlow, roughness: 0.16, metalness: 0.06,
        emissive: pal.cabinGlow, emissiveIntensity: nightMode ? 1.35 : 0.06,
        dayEmissive: pal.cabinGlow, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.cabinGlow, nightEmissiveIntensity: 1.35, nightUseAccent: false
    });
    const matNavRed = makeMat('mat_jet_nav_red', 'emissive_core', {
        color: '#FF3344', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3344', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FF3344', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF3344', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_jet_nav_green', 'emissive_core', {
        color: '#2EE66B', roughness: 0.14, metalness: 0.05,
        emissive: '#2EE66B', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#2EE66B', dayEmissiveIntensity: 0.28,
        nightEmissive: '#2EE66B', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matLandingLight = makeMat('mat_jet_landing_light', 'emissive_core', {
        color: accentHex, roughness: 0.12, metalness: 0.05,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.24,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matLiveryDecal = makeCanvasDecal('mat_jet_livery_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.livery;
        ctx.fillRect(0, h * 0.56, w, h * 0.14);
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, h * 0.72, w, h * 0.06);
        ctx.fillStyle = pal.livery;
        ctx.font = `bold ${Math.round(h * 0.26)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('URBAN AIR', w * 0.08, h * 0.34, w * 0.56);
        ctx.fillStyle = pal.trim;
        ctx.font = `bold ${Math.round(h * 0.14)}px monospace`;
        ctx.textAlign = 'right';
        ctx.fillText(pal.code, w * 0.94, h * 0.36, w * 0.26);
    }, { width: 512, height: 128, roughness: 0.32, metalness: 0.08 });

    const matTailDecal = makeCanvasDecal('mat_jet_tail_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.livery;
        ctx.beginPath();
        ctx.moveTo(w * 0.12, h * 0.86);
        ctx.lineTo(w * 0.54, h * 0.14);
        ctx.lineTo(w * 0.88, h * 0.14);
        ctx.lineTo(w * 0.46, h * 0.86);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.52, h * 0.86);
        ctx.lineTo(w * 0.78, h * 0.42);
        ctx.lineTo(w * 0.90, h * 0.42);
        ctx.lineTo(w * 0.64, h * 0.86);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_sky;
        const ax = rHex(applied.accentColor, p.accent);
        if (matByName.mat_jet_body) matByName.mat_jet_body.color.set(p.body);
        if (matByName.mat_jet_belly) matByName.mat_jet_belly.color.set(p.belly);
        if (matByName.mat_jet_livery) matByName.mat_jet_livery.color.set(p.livery);
        if (matByName.mat_jet_caliper) matByName.mat_jet_caliper.color.set(p.livery);
        if (matByName.mat_jet_cabin_glow) {
            matByName.mat_jet_cabin_glow.color.set(p.cabinGlow);
            setDayEmissive(matByName.mat_jet_cabin_glow, p.cabinGlow, 0.06);
            setNightEmissive(matByName.mat_jet_cabin_glow, p.cabinGlow, 1.35);
        }
        if (matByName.mat_jet_landing_light) {
            matByName.mat_jet_landing_light.color.set(ax);
            setDayEmissive(matByName.mat_jet_landing_light, ax, 0.24);
            setNightEmissive(matByName.mat_jet_landing_light, ax, 1.65);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-15, 15], z: [-18, 18] }
    }));

    const fy = L.fuselageCenterY;
    const rF = L.rFuselage;
    const fusePath = [
        [0, fy + 0.38 * S, -L.halfL],
        [0, fy + 0.20 * S, -L.halfL * 0.74],
        [0, fy, -L.halfL * 0.44],
        [0, fy, L.halfL * 0.48],
        [0, fy - 0.08 * S, L.halfL * 0.72],
        [0, fy - 0.22 * S, L.halfL * 0.89],
        [0, fy - 0.32 * S, L.halfL]
    ];
    const fuseStations = [
        { t: 0.00, profile: 'circle', scaleX: 0.14 * S, scaleY: 0.15 * S },
        { t: 0.14, profile: 'circle', scaleX: 0.56 * S, scaleY: 0.62 * S },
        { t: 0.28, profile: 'circle', scaleX: rF, scaleY: rF * 1.07 },
        { t: 0.74, profile: 'circle', scaleX: rF, scaleY: rF * 1.07 },
        { t: 0.86, profile: 'circle', scaleX: rF * 0.84, scaleY: rF * 0.86 },
        { t: 0.95, profile: 'circle', scaleX: rF * 0.44, scaleY: rF * 0.44 },
        { t: 1.00, profile: 'circle', scaleX: 0.08 * S, scaleY: 0.08 * S }
    ];
    const fuseGeo = makeLoftSurface(fusePath, fuseStations, {
        tubularSeg: 28, radialSeg: 20, normalHint: [1, 0, 0], binormalHint: [0, 1, 0],
        smoothStep: true, smoothCapNormals: true
    });
    const fuselageMesh = markNamedPart(makeMesh('airliner_fuselage', fuseGeo, matBody));
    fuselagePivot.add(fuselageMesh);
    fuseGeo.dispose();

    const radomeRingGeo = new THREE.TorusGeometry(0.45 * S, 0.022 * S, 6, 18);
    const radomeRing = makeMesh('nose_radome_ring', radomeRingGeo, matTrim);
    radomeRing.position.set(0, fy - 0.21 * S, L.halfL * 0.885);
    fuselagePivot.add(radomeRing);
    radomeRingGeo.dispose();

    const bellyFairing = makeMesh(
        'wing_root_belly_fairing',
        bakeConvexEdgeHighlight(makeRoundedBox(rF * 1.62, 0.68 * S, 3.65 * S, 0.24 * S, 3, 2.3)),
        matBelly
    );
    bellyFairing.position.set(0, fy - rF * 0.84, -0.05 * S);
    fuselagePivot.add(bellyFairing);

    const cockpitFrame = makeMesh(
        'cockpit_windshield_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(1.26 * S, 0.34 * S, 0.92 * S, 0.09 * S, 2, 2.4)),
        matTrim
    );
    cockpitFrame.position.set(0, fy + 0.30 * S, L.halfL * 0.72);
    cockpitFrame.rotation.x = 0.24;
    fuselagePivot.add(cockpitFrame);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const frontPane = makeMesh(`cockpit_glass_front_${tag}`, makeRoundedBox(0.42 * S, 0.24 * S, 0.06 * S, 0.02 * S, 2, 2.5), matGlass, false);
        frontPane.position.set(sgn * 0.24 * S, fy + 0.33 * S, L.halfL * 0.785);
        frontPane.rotation.set(-0.34, sgn * 0.32, 0);
        const sidePane = makeMesh(`cockpit_glass_side_${tag}`, makeRoundedBox(0.06 * S, 0.23 * S, 0.44 * S, 0.02 * S, 2, 2.5), matGlass, false);
        sidePane.position.set(sgn * 0.61 * S, fy + 0.31 * S, L.halfL * 0.71);
        sidePane.rotation.set(0.06, sgn * 0.24, sgn * -0.14);
        const pilotHeadrest = makeMesh(`cockpit_seat_${tag}`, makeRoundedBox(0.18 * S, 0.22 * S, 0.14 * S, 0.04 * S, 2, 2.4), matDarkMetal);
        pilotHeadrest.position.set(sgn * 0.24 * S, fy + 0.26 * S, L.halfL * 0.69);
        const pitot = makeMesh(`nose_pitot_${tag}`, makeRoundedBox(0.03 * S, 0.03 * S, 0.24 * S, 0.01 * S, 1, 2.4), matMetal);
        pitot.position.set(sgn * 0.68 * S, fy - 0.16 * S, L.halfL * 0.80);
        fuselagePivot.add(frontPane, sidePane, pilotHeadrest, pitot);
    }

    const windowLen = L.length * 0.56;
    const windowCount = Math.round(fuselageLength * 1.1);
    const winStep = windowLen / windowCount;
    const winStartZ = L.doorZ - 0.86 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stripBezel = makeMesh(
            `cabin_window_band_${tag}`,
            makeRoundedBox(0.05 * S, 0.28 * S, windowLen + 0.16 * S, 0.018 * S, 2, 2.4),
            matLivery
        );
        stripBezel.position.set(sgn * (rF - 0.008 * S), fy + 0.16 * S, winStartZ - windowLen * 0.5);
        fuselagePivot.add(stripBezel);

        const winGeo = makeRoundedBox(0.032 * S, 0.14 * S, 0.11 * S, 0.032 * S, 1, 2.4);
        for (let i = 0; i < windowCount; i++) {
            const wz = winStartZ - (i + 0.5) * winStep;
            const win = makeMesh(`cabin_win_${tag}_${i}`, winGeo, matCabinGlow, false);
            win.position.set(sgn * (rF + 0.014 * S), fy + 0.16 * S, wz);
            fuselagePivot.add(win);
        }
        winGeo.dispose();

        const liveryHost = makeMesh(
            `livery_plate_${tag}`,
            makeRoundedBox(0.025 * S, 0.34 * S, 3.2 * S, 0.008 * S, 1, 2.4),
            matBody
        );
        liveryHost.position.set(sgn * (rF - 0.004 * S), fy - 0.18 * S, 0.85 * S);
        fuselagePivot.add(liveryHost);
        mountSurfaceDecal(`fuselage_livery_decal_${tag}`, liveryHost, matLiveryDecal, [3.0 * S, 0.30 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: fuselagePivot
        });
    }

    const doorFrame = makeMesh(
        'boarding_door_vestibule',
        makeRecessedPanel(0.22 * S, 1.18 * S, 0.68 * S, 0.05 * S, 0.16 * S, 0.012 * S, { upAxis: '+x' }),
        matTrim
    );
    doorFrame.position.set(rF - 0.08 * S, L.doorY, L.doorZ);
    fuselagePivot.add(doorFrame);

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', fuselagePivot, [rF + 0.02 * S, L.doorY, L.doorZ + 0.32 * S], {
        role: 'door_hinge', axes: ['y'], limitsDeg: { y: [-85, 0] }, defaultOpenRatio: openAmount
    }));
    const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, -openAmount * 1.25, 0] });
    const doorPanel = makeMesh('boarding_door_panel', bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 1.10 * S, 0.62 * S, 0.03 * S, 2, 2.4)), matBody);
    doorPanel.position.set(0.01 * S, 0, -0.31 * S);
    const doorWin = makeMesh('boarding_door_window', makeRoundedBox(0.03 * S, 0.22 * S, 0.15 * S, 0.03 * S, 1, 2.4), matGlass, false);
    doorWin.position.set(0.045 * S, 0.22 * S, -0.31 * S);
    const doorHandle = makeMesh('boarding_door_handle', makeRoundedBox(0.04 * S, 0.05 * S, 0.18 * S, 0.01 * S, 1, 2.4), matMetal);
    doorHandle.position.set(0.05 * S, -0.04 * S, -0.46 * S);
    doorLOffset.add(doorPanel, doorWin, doorHandle);

    const cargoHatch = makeMesh(
        'starboard_cargo_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, 0.56 * S, 0.94 * S, 0.02 * S, 2, 2.4)),
        matBelly
    );
    cargoHatch.position.set(-(rF - 0.02 * S), fy - 0.44 * S, L.doorZ - 0.35 * S);
    cargoHatch.rotation.z = 0.28;
    fuselagePivot.add(cargoHatch);

    const satcomDome = makeMesh(
        'dorsal_satcom_radome',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.22 * S, 1.48 * S, 0.10 * S, 3, 2.3)),
        matBody
    );
    satcomDome.position.set(0, fy + rF * 1.07 + 0.05 * S, -0.55 * S);
    const dorsalAnt = makeMesh('dorsal_vhf_antenna', makeRoundedBox(0.04 * S, 0.34 * S, 0.28 * S, 0.012 * S, 1, 2.4), matLivery);
    dorsalAnt.position.set(0, fy + rF * 1.07 + 0.14 * S, 1.95 * S);
    dorsalAnt.rotation.x = -0.32;
    const ventralAnt = makeMesh('ventral_vhf_antenna', makeRoundedBox(0.04 * S, 0.24 * S, 0.22 * S, 0.01 * S, 1, 2.4), matTrim);
    ventralAnt.position.set(0, fy - rF * 1.04 - 0.08 * S, -2.15 * S);
    ventralAnt.rotation.x = 0.28;
    const beaconTop = makeMesh('beacon_top', makeRoundedBox(0.09 * S, 0.11 * S, 0.14 * S, 0.04 * S, 2, 2.4), matNavRed, false);
    beaconTop.position.set(0, fy + rF * 1.07 + 0.04 * S, 0.65 * S);
    const beaconBot = makeMesh('beacon_bottom', makeRoundedBox(0.09 * S, 0.09 * S, 0.14 * S, 0.035 * S, 2, 2.4), matNavRed, false);
    beaconBot.position.set(0, fy - rF * 1.04 - 0.03 * S, 0.85 * S);
    fuselagePivot.add(satcomDome, dorsalAnt, ventralAnt, beaconTop, beaconBot);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPath = [
            [sgn * (rF * 0.72), L.wingRootY, L.wingRootZ],
            [sgn * (L.halfSpan * 0.46), L.wingRootY + 0.16 * S, L.wingRootZ - 0.85 * S],
            [sgn * L.halfSpan, L.wingRootY + 0.42 * S, L.wingRootZ - 2.02 * S]
        ];
        const wingStations = [
            { t: 0.0, profile: 'airfoil', thickness: 0.30 * S, chord: 2.38 * S },
            { t: 0.46, profile: 'airfoil', thickness: 0.20 * S, chord: 1.54 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.10 * S, chord: 0.78 * S }
        ];
        const wingGeo = makeLoftSurface(wingPath, wingStations, {
            tubularSeg: 14, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side
        });
        const wingMesh = markNamedPart(makeMesh(`main_wing_${side}`, wingGeo, matBelly));
        fuselagePivot.add(wingMesh);
        wingGeo.dispose();

        const leadLight = makeMesh(`wing_landing_light_${side}`, makeRoundedBox(0.24 * S, 0.10 * S, 0.08 * S, 0.025 * S, 1, 2.5), matLandingLight, false);
        leadLight.position.set(sgn * (rF + 0.34 * S), L.wingRootY + 0.02 * S, L.wingRootZ + 0.96 * S);
        fuselagePivot.add(leadLight);

        for (let k = 0; k < 3; k++) {
            const frac = 0.30 + k * 0.22;
            const fx = sgn * (rF * 0.72 + (L.halfSpan - rF * 0.72) * frac);
            const fyCanoe = L.wingRootY + 0.42 * S * frac - 0.14 * S;
            const fzCanoe = L.wingRootZ - 2.02 * S * frac - 0.78 * S * (1 - frac * 0.35);
            const canoe = makeMesh(`flap_track_canoe_${side}_${k}`, makeRoundedBox(0.11 * S, 0.13 * S, 0.62 * S, 0.04 * S, 2, 2.4), matLivery);
            canoe.position.set(fx, fyCanoe, fzCanoe);
            fuselagePivot.add(canoe);
        }

        const ailPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot, [
            sgn * (L.halfSpan * 0.76), L.wingRootY + 0.31 * S, L.wingRootZ - 1.98 * S
        ], { role: 'control_surface', axes: ['x'], limitsDeg: { x: [-22, 22] } }));
        const ailOff = makeOffsetGroup(ailPivot, `aileron_${side}_offset`, { rot: [0, sgn * 0.34, sgn * 0.06] });
        const ailBlade = makeMesh(`aileron_blade_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(1.55 * S, 0.065 * S, 0.28 * S, 0.015 * S, 2, 2.5)), matBody);
        ailBlade.position.set(0, 0, -0.13 * S);
        ailOff.add(ailBlade);

        if (hasWinglets) {
            const wlPath = [
                [sgn * (L.halfSpan - 0.04 * S), L.wingRootY + 0.40 * S, L.wingRootZ - 2.02 * S],
                [sgn * (L.halfSpan + 0.26 * S), L.wingRootY + 1.24 * S, L.wingRootZ - 2.44 * S]
            ];
            const wlStations = [
                { t: 0.0, profile: 'airfoil', thickness: 0.095 * S, chord: 0.76 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.055 * S, chord: 0.38 * S }
            ];
            const wlGeo = makeLoftSurface(wlPath, wlStations, {
                tubularSeg: 6, radialSeg: 10, normalHint: [sgn, 0.26, 0], binormalHint: [0, 0, 1]
            });
            fuselagePivot.add(makeMesh(`winglet_${side}`, wlGeo, matLivery));
            wlGeo.dispose();
        }

        const navMat = side === 'l' ? matNavRed : matNavGreen;
        const navLamp = makeMesh(`wingtip_nav_${side}`, makeRoundedBox(0.11 * S, 0.08 * S, 0.16 * S, 0.03 * S, 1, 2.4), navMat, false);
        navLamp.position.set(sgn * (L.halfSpan + 0.03 * S), L.wingRootY + 0.43 * S, L.wingRootZ - 1.72 * S);
        fuselagePivot.add(navLamp);

        const pylon = makeMesh(`engine_pylon_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.56 * S, 1.38 * S, 0.05 * S, 2, 2.4)), matBelly);
        pylon.position.set(sgn * L.engineX, L.engineY + 0.46 * S, L.engineZ - 0.46 * S);
        fuselagePivot.add(pylon);

        const rE = L.rEngine;
        const cowlingGeo = makeLatheProfile([
            [0, -0.78 * S],
            [rE * 0.46, -0.78 * S],
            [rE * 0.78, -0.72 * S],
            [rE * 0.96, -0.32 * S],
            [rE, 0.22 * S],
            [rE * 0.94, 0.68 * S],
            [rE * 0.84, 0.78 * S],
            [rE * 0.76, 0.72 * S],
            [rE * 0.76, 0.36 * S],
            [0, 0.36 * S]
        ], 18);
        cowlingGeo.rotateX(Math.PI * 0.5);
        const cowling = markNamedPart(makeMesh(`engine_nacelle_${side}`, cowlingGeo, matBody));
        cowling.position.set(sgn * L.engineX, L.engineY, L.engineZ);
        fuselagePivot.add(cowling);
        cowlingGeo.dispose();

        const lipGeo = new THREE.TorusGeometry(rE * 0.86, 0.055 * S, 8, 18);
        const lip = makeMesh(`engine_intake_lip_${side}`, lipGeo, matMetal);
        lip.position.set(sgn * L.engineX, L.engineY, L.engineZ + 0.74 * S);
        fuselagePivot.add(lip);
        lipGeo.dispose();

        const nozzleGeo = makeLatheProfile([
            [0, -0.34 * S],
            [rE * 0.34, -0.34 * S],
            [rE * 0.54, 0.0],
            [0, 0.0]
        ], 14);
        nozzleGeo.rotateX(Math.PI * 0.5);
        const nozzle = makeMesh(`engine_exhaust_cone_${side}`, nozzleGeo, matDarkMetal);
        nozzle.position.set(sgn * L.engineX, L.engineY, L.engineZ - 0.76 * S);
        fuselagePivot.add(nozzle);
        nozzleGeo.dispose();

        const fanPivot = markNamedPart(mountPivotAtLocal(`fan_${side}_pivot`, fuselagePivot, [sgn * L.engineX, L.engineY, L.engineZ + 0.44 * S], {
            role: 'engine_fan', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 160, spinAxis: 'z' }
        }));
        const spinGeo = makeLatheProfile([[0, 0], [rE * 0.24, 0], [rE * 0.16, 0.16 * S], [0, 0.24 * S]], 12);
        spinGeo.rotateX(Math.PI * 0.5);
        fanPivot.add(makeMesh(`fan_spinner_${side}`, spinGeo, matTrim));
        spinGeo.dispose();

        const bladeGeo = makeRoundedBox(0.095 * S, rE * 0.54, 0.025 * S, 0.008 * S, 1, 2.4);
        for (let b = 0; b < 8; b++) {
            const ang = (b / 8) * Math.PI * 2;
            const blade = makeMesh(`fan_blade_${side}_${b}`, bladeGeo, matDarkMetal);
            blade.position.set(Math.cos(ang) * rE * 0.44, Math.sin(ang) * rE * 0.44, 0.02 * S);
            blade.rotation.set(0, 0.45, ang - Math.PI * 0.5);
            fanPivot.add(blade);
        }
        bladeGeo.dispose();
    }

    const finPath = [
        [0, L.finBaseY, L.finBaseZ],
        [0, L.finBaseY + L.finHeight, L.finTopZ]
    ];
    const finStations = [
        { t: 0.0, profile: 'airfoil', thickness: 0.24 * S, chord: 2.24 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.11 * S, chord: 1.04 * S }
    ];
    const finGeo = makeLoftSurface(finPath, finStations, {
        tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1]
    });
    const finMesh = markNamedPart(makeMesh('vertical_stabilizer', finGeo, matLivery));
    fuselagePivot.add(finMesh);
    finGeo.dispose();

    const tailSweepRad = Math.atan2(L.finBaseZ - L.finTopZ, L.finHeight);
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, L.finBaseY + 0.18 * S, L.finBaseZ - 1.04 * S], {
        role: 'control_surface', axes: ['y'], limitsDeg: { y: [-25, 25] }
    }));
    const rudderOff = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [-tailSweepRad * 0.72, 0, 0] });
    const rudderBlade = makeMesh('rudder_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, L.finHeight * 0.88, 0.42 * S, 0.02 * S, 2, 2.5)), matBody);
    rudderBlade.position.set(0, L.finHeight * 0.44, -0.20 * S);
    rudderOff.add(rudderBlade);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const decalPlate = makeMesh(`tail_emblem_plate_${tag}`, makeRoundedBox(0.02 * S, 0.96 * S, 0.86 * S, 0.008 * S, 1, 2.4), matLivery);
        decalPlate.position.set(sgn * 0.095 * S, L.finBaseY + L.finHeight * 0.46, (L.finBaseZ + L.finTopZ) * 0.5 + 0.04 * S);
        fuselagePivot.add(decalPlate);
        mountSurfaceDecal(`tail_emblem_${tag}`, decalPlate, matTailDecal, [0.76 * S, 0.84 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: fuselagePivot
        });

        const hStabPath = [
            [sgn * 0.24 * S, fy + 0.26 * S, -L.halfL * 0.76],
            [sgn * 2.16 * S, fy + 0.44 * S, -L.halfL * 0.96]
        ];
        const hStabStations = [
            { t: 0.0, profile: 'airfoil', thickness: 0.14 * S, chord: 1.24 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.07 * S, chord: 0.56 * S }
        ];
        const hStabGeo = makeLoftSurface(hStabPath, hStabStations, {
            tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: tag
        });
        fuselagePivot.add(makeMesh(`horiz_stabilizer_${tag}`, hStabGeo, matBelly));
        hStabGeo.dispose();
    }

    const apuGeo = makeLatheProfile([[0, -0.26 * S], [0.10 * S, -0.26 * S], [0.15 * S, 0], [0, 0]], 10);
    apuGeo.rotateX(Math.PI * 0.5);
    const apuCone = makeMesh('tail_apu_exhaust', apuGeo, matDarkMetal);
    apuCone.position.set(0, fy + 0.38 * S, -L.halfL);
    fuselagePivot.add(apuCone);
    apuGeo.dispose();

    const gearMountY = fy - rF * 0.82;
    const noseStrutLen = gearMountY - L.rWheelNose;
    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, gearMountY, L.noseGearZ], {
        role: 'landing_gear', axes: ['x'], limitsDeg: { x: [0, 88] }
    }));
    makeStrutBetween('nose_oleo_strut', [0, 0.06 * S, 0], [0, -noseStrutLen + 0.08 * S, 0], [0.075 * S, 0.055 * S], matMetal, { parent: gearFrontPivot });
    makeStrutBetween('nose_drag_brace', [0, -0.02 * S, 0.34 * S], [0, -noseStrutLen * 0.55, 0], 0.036 * S, matDarkMetal, { parent: gearFrontPivot });
    const noseYoke = makeMesh('nose_axle_yoke', makeRoundedBox(0.38 * S, 0.08 * S, 0.10 * S, 0.02 * S, 1, 2.4), matDarkMetal);
    noseYoke.position.set(0, -noseStrutLen, 0);
    const noseBayDoor = makeMesh('nose_gear_door', makeRoundedBox(0.05 * S, 0.34 * S, 0.56 * S, 0.015 * S, 1, 2.4), matBelly);
    noseBayDoor.position.set(0.24 * S, -0.18 * S, 0.10 * S);
    gearFrontPivot.add(noseYoke, noseBayDoor);

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', gearFrontPivot, [0, -noseStrutLen, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    for (const sgn of [-1, 1]) {
        const wGroup = buildVehicleWheel(`wheel_nose_${sgn > 0 ? 'l' : 'r'}`, wheelFrontPivot, {
            scale: S, wheelR: L.rWheelNose, tireW: L.tireWNose, side: sgn > 0 ? 'l' : 'r', spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        wGroup.group.position.set(sgn * 0.16 * S, 0, 0);
    }

    const mainStrutLen = gearMountY - L.rWheelMain;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * L.mainGearX, gearMountY, L.mainGearZ], {
            role: 'landing_gear', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-85, 0] : [0, 85] }
        }));
        makeStrutBetween(`main_oleo_${side}`, [0, 0.14 * S, 0], [0, -mainStrutLen + 0.08 * S, 0], [0.095 * S, 0.072 * S], matMetal, { parent: gPivot });
        makeStrutBetween(`main_side_brace_${side}`, [-sgn * 0.44 * S, 0.02 * S, 0], [0, -mainStrutLen * 0.52, 0], 0.044 * S, matDarkMetal, { parent: gPivot });
        const axleStub = makeMesh(`main_axle_${side}`, makeRoundedBox(0.56 * S, 0.10 * S, 0.12 * S, 0.025 * S, 1, 2.4), matDarkMetal);
        axleStub.position.set(0, -mainStrutLen, 0);
        const gearDoor = makeMesh(`main_gear_door_${side}`, makeRoundedBox(0.06 * S, 0.58 * S, 0.56 * S, 0.015 * S, 1, 2.4), matBelly);
        gearDoor.position.set(sgn * 0.14 * S, -0.28 * S, 0);
        gPivot.add(axleStub, gearDoor);

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, gPivot, [0, -mainStrutLen, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        for (const ws of [-1, 1]) {
            const wSub = buildVehicleWheel(`wheel_main_${side}_${ws > 0 ? 'out' : 'in'}`, wPivot, {
                scale: S, wheelR: L.rWheelMain, tireW: L.tireWMain, side: ws > 0 ? 'l' : 'r', spokeCount: 5
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
            wSub.group.position.set(ws * 0.22 * S, 0, 0);
        }
    }

    addSocket('driver_seat', fuselagePivot, [0.24 * S, fy + 0.12 * S, L.halfL * 0.68], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', fuselagePivot, [0.46 * S, fy - 0.12 * S, 1.45 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_2', fuselagePivot, [-0.46 * S, fy - 0.12 * S, 1.45 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('thruster_fx_1', fuselagePivot, [L.engineX, L.engineY, L.engineZ - 0.94 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', fuselagePivot, [-L.engineX, L.engineY, L.engineZ - 0.94 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addCollider({
        name: 'col_fuselage', type: 'box', parentNode: fuselagePivot,
        center: [0, fy, 0], halfExtents: [rF * 1.05, rF * 1.12, L.halfL * 0.98], layer: 'vehicle'
    });
    addCollider({
        name: 'col_wing_l', type: 'box', parentNode: fuselagePivot,
        center: [L.halfSpan * 0.54, L.wingRootY + 0.20 * S, L.wingRootZ - 0.96 * S],
        rot: [0, 0.36, 0.06], halfExtents: [L.halfSpan * 0.48, 0.34 * S, 0.92 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_wing_r', type: 'box', parentNode: fuselagePivot,
        center: [-L.halfSpan * 0.54, L.wingRootY + 0.20 * S, L.wingRootZ - 0.96 * S],
        rot: [0, -0.36, -0.06], halfExtents: [L.halfSpan * 0.48, 0.34 * S, 0.92 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_tail_fin', type: 'box', parentNode: fuselagePivot,
        center: [0, L.finBaseY + L.finHeight * 0.5, (L.finBaseZ + L.finTopZ) * 0.5],
        halfExtents: [0.22 * S, L.finHeight * 0.5, 1.05 * S], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wingSpan: Number((L.halfSpan * 2).toFixed(4)),
            wheelRadius: Number(L.rWheelMain.toFixed(4)),
            wheelbase: Number((L.noseGearZ - L.mainGearZ).toFixed(4))
        }
    });
}