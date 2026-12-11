// Asset: mars_exploration_rover | Pack: space_pack | OpenPoly3D V1.0 Recipe
// 6-wheeled planetary exploration rover with rocker-bogie suspension, articulated sensor mast,
// high-gain parabolic dish, aft MMRTG radiator, robotic coring arm, and deployable solar wings.

export const meta = {
    id: 'mars_exploration_rover',
    name: 'Mars Exploration Rover',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'articulated_arm', 'deployable_solar'],
    sceneTags: ['space', 'mars', 'rover', 'scifi', 'exploration', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ceramic_gold', options: ['ceramic_gold', 'ares_crimson', 'lunar_graphite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 2.65, min: 2.35, max: 3.05, step: 0.1 },
        hasSolarWings: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ceramic Expedition', values: { colorway: 'ceramic_gold', accentColor: '', chassisLength: 2.65, hasSolarWings: true, openAmount: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Scout', values: { colorway: 'ares_crimson', accentColor: '', chassisLength: 2.35, hasSolarWings: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Full Survey Deploy', values: { colorway: 'ceramic_gold', accentColor: '', chassisLength: 3.05, hasSolarWings: true, openAmount: 1.0, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Crater Scan', values: { colorway: 'lunar_graphite', accentColor: '#00E5FF', chassisLength: 2.75, hasSolarWings: true, openAmount: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'RTG Heavy Chassis', values: { colorway: 'ares_crimson', accentColor: '#FF9E2C', chassisLength: 2.85, hasSolarWings: false, openAmount: 0.75, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mars_habitat_dome', 'orbital_comm_relay_tower', 'planetary_sample_crate', 'eva_astronaut_explorer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        buildVehicleWheel, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ceramic_gold', 'ares_crimson', 'lunar_graphite'], 'ceramic_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 2.35, 3.05, 2.65);
    const hasSolarWings = options.hasSolarWings !== undefined ? Boolean(options.hasSolarWings) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasSolarWings, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ceramic_gold: { body: '#F0ECE3', trim: '#2E343E', foil: '#D4A24C', titanium: '#B4BFC9', caliper: '#D96B27', light: '#00E5FF' },
        ares_crimson: { body: '#C9483B', trim: '#242932', foil: '#E0B25A', titanium: '#ADB8C4', caliper: '#F4B942', light: '#FF9E2C' },
        lunar_graphite: { body: '#464E5B', trim: '#1F242C', foil: '#C89D46', titanium: '#9EA9B6', caliper: '#00B4D8', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ceramic_gold;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        bodyW: 1.14 * S,
        bodyH: 0.54 * S,
        groundClearance: 0.56 * S,
        deckY: 1.10 * S,
        rWheel: 0.31 * S,
        tireW: 0.24 * S,
        frontAxleZ: chassisLength * 0.37 * S,
        midAxleZ: -0.04 * S,
        rearAxleZ: -chassisLength * 0.37 * S,
        trackHalfW: 0.96 * S,
        mastX: 0.28 * S,
        mastZ: chassisLength * 0.24 * S,
        mastH: 0.88 * S,
        dishX: -0.32 * S,
        dishZ: -chassisLength * 0.16 * S,
        armBaseX: -0.22 * S,
        armBaseY: 0.78 * S,
        armBaseZ: chassisLength * 0.44 * S,
        armUpperLen: 0.56 * S,
        armForeLen: 0.48 * S,
        rtgY: 0.96 * S,
        rtgZ: -chassisLength * 0.46 * S,
        wingW: 0.72 * S,
        wingD: chassisLength * 0.54 * S
    });

    const matBody = makeMat('mat_rover_body', 'primary_surface', { color: pal.body, roughness: 0.34, metalness: 0.10, hdrClearcoat: 0.45 });
    const matTrim = makeMat('mat_rover_trim', 'secondary_trim', { color: pal.trim, roughness: 0.74, metalness: 0.12, microKind: 'panel_lines' });
    const matFoil = makeMat('mat_rover_foil', 'metal_hardware', { color: pal.foil, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matTitanium = makeMat('mat_rover_titanium', 'metal_hardware', { color: pal.titanium, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matDarkMetal = makeMat('mat_rover_dark_metal', 'metal_hardware', { color: '#383F49', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84 });
    const matTire = makeMat('mat_rover_tire', 'secondary_trim', { color: '#262B33', roughness: 0.84, metalness: 0.08, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_rover_rim', 'metal_hardware', { color: pal.titanium, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_rover_rotor', 'metal_hardware', { color: '#606875', roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_rover_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.30, metalness: 0.22, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_rover_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false });
    const matLight = makeMat('mat_rover_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_rover_beacon', 'emissive_core', {
        color: '#FF5E3A', roughness: 0.16, metalness: 0.05,
        emissive: '#FF5E3A', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF5E3A', dayEmissiveIntensity: 0.24, nightEmissive: '#FF5E3A', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalSide = makeCanvasDecal('decal_rover_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242E';
        ctx.fillRect(14, 18, w - 28, h - 36);
        ctx.fillStyle = pal.foil;
        ctx.fillRect(14, 18, w - 28, 16);
        ctx.fillStyle = pal.caliper;
        ctx.fillRect(14, h - 34, 110, 16);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('ARES-09', 36, 92, 230);
        ctx.fillStyle = '#9FB3C8';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('EXO-GEOLOGY LAB', 36, 122, 260);
        ctx.strokeStyle = pal.foil;
        ctx.lineWidth = 4;
        ctx.strokeRect(w - 132, 46, 94, 68);
        ctx.fillStyle = pal.light;
        ctx.fillRect(w - 118, 62, 66, 14);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('SEC-04', w - 118, 102, 74);
    }, { width: 512, height: 160, roughness: 0.42, metalness: 0.12 });

    const decalDeck = makeCanvasDecal('decal_rover_deck', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#242A34';
        ctx.fillRect(20, 20, w - 40, h - 40);
        ctx.strokeStyle = pal.foil;
        ctx.lineWidth = 8;
        ctx.strokeRect(28, 28, w - 56, h - 56);
        const swatches = ['#C93B4B', '#2F6FD6', '#56A846', '#E2C285', '#EEF5FB'];
        swatches.forEach((hex, idx) => {
            ctx.fillStyle = hex;
            ctx.fillRect(54 + idx * 82, 58, 66, 66);
        });
        ctx.fillStyle = '#181D25';
        ctx.fillRect(54, 152, w - 108, 176);
        ctx.strokeStyle = '#3E4B5C';
        ctx.lineWidth = 3;
        for (let i = 1; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(54 + i * 68, 152);
            ctx.lineTo(54 + i * 68, 328);
            ctx.stroke();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('CALIBRATION DECK', 58, 396, 396);
        ctx.fillStyle = pal.foil;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('OPENPOLY3D // MARS-V1', 58, 442, 396);
    }, { width: 512, height: 512, roughness: 0.46, metalness: 0.10 });

    const decalSolar = makeCanvasDecal('decal_rover_solar', (ctx, w, h) => {
        ctx.fillStyle = '#14223B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E9ECF';
        ctx.lineWidth = 3;
        const cols = 8;
        const rows = 4;
        const cw = w / cols;
        const ch = h / rows;
        for (let c = 0; c < cols; c++) {
            for (let r = 0; r < rows; r++) {
                ctx.fillStyle = (c + r) % 2 === 0 ? '#182C4D' : '#1D355C';
                ctx.fillRect(c * cw + 4, r * ch + 4, cw - 8, ch - 8);
                ctx.strokeRect(c * cw + 4, r * ch + 4, cw - 8, ch - 8);
            }
        }
        ctx.fillStyle = '#B8C4D0';
        for (let r = 1; r < rows; r++) ctx.fillRect(0, r * ch - 2, w, 4);
    }, { width: 512, height: 256, roughness: 0.16, metalness: 0.34, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ceramic_gold;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_rover_body) matByName.mat_rover_body.color.set(p.body);
        if (matByName.mat_rover_trim) matByName.mat_rover_trim.color.set(p.trim);
        if (matByName.mat_rover_foil) matByName.mat_rover_foil.color.set(p.foil);
        if (matByName.mat_rover_titanium) matByName.mat_rover_titanium.color.set(p.titanium);
        if (matByName.mat_rover_rim) matByName.mat_rover_rim.color.set(p.titanium);
        if (matByName.mat_rover_caliper) matByName.mat_rover_caliper.color.set(p.caliper);
        if (matByName.mat_rover_light) {
            matByName.mat_rover_light.color.set(lx);
            setDayEmissive(matByName.mat_rover_light, lx, 0.32);
            setNightEmissive(matByName.mat_rover_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    // Primary Warm Electronics Box (WEB) chassis + thermal belly & upper equipment deck
    const hullLen = L.length * 0.84;
    const hullCenterY = L.groundClearance + L.bodyH * 0.5;
    const hullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, hullLen, 0.055 * S, { segments: 2, smoothness: 2.4, taper: 0.94, taperAnchor: 'bottom' }));
    const hullMesh = markNamedPart(makeMesh('rover_chassis_body', hullGeo, matBody));
    hullMesh.position.set(0, hullCenterY, -0.02 * S);
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const bellyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.86, 0.11 * S, hullLen * 0.90, 0.03 * S, 2, 2.5));
    const bellyMesh = makeMesh('rover_belly_skid', bellyGeo, matTrim);
    bellyMesh.position.set(0, L.groundClearance - 0.02 * S, -0.02 * S);
    chassisPivot.add(bellyMesh);
    bellyGeo.dispose();

    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 1.06, 0.08 * S, hullLen * 0.96, 0.022 * S, 2, 2.5));
    const deckMesh = markNamedPart(makeMesh('rover_top_deck', deckGeo, matTrim));
    deckMesh.position.set(0, L.deckY, -0.02 * S);
    chassisPivot.add(deckMesh);
    deckGeo.dispose();

    const noseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.78, L.bodyH * 0.72, 0.24 * S, 0.035 * S, 2, 2.4));
    const noseMesh = makeMesh('rover_front_bulkhead', noseGeo, matFoil);
    noseMesh.position.set(0, hullCenterY - 0.02 * S, hullLen * 0.5 + 0.04 * S);
    chassisPivot.add(noseMesh);
    noseGeo.dispose();

    // Side recessed science instrument bays & gold MLI foil trim
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bayGeo = makeRecessedPanel(0.065 * S, 0.21 * S, hullLen * 0.44, 0.022 * S, 0.032 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' });
        const bayMesh = makeMesh(`side_science_bay_${tag}`, bayGeo, matTrim);
        bayMesh.position.set(sgn * (L.bodyW * 0.5 + 0.012 * S), hullCenterY - 0.09 * S, -0.06 * S);
        chassisPivot.add(bayMesh);
        bayGeo.dispose();

        const foilBar = makeMesh(`side_mli_foil_${tag}`, makeRoundedBox(0.045 * S, 0.09 * S, hullLen * 0.78, 0.012 * S, 2, 2.5), matFoil);
        foilBar.position.set(sgn * (L.bodyW * 0.5 + 0.008 * S), L.deckY - 0.08 * S, -0.02 * S);
        chassisPivot.add(foilBar);

        mountSurfaceDecal(`livery_side_${tag}`, hullMesh, decalSide, [0.54 * S, 0.17 * S], {
            face: sgn > 0 ? '+x' : '-x',
            offsetUV: [0.06 * S, 0.09 * S],
            surfaceOffset: 0.0048,
            conformToSurface: 'auto'
        });
    }

    mountSurfaceDecal('deck_calibration_plate', deckMesh, decalDeck, [0.46 * S, 0.46 * S], {
        face: '+y',
        offsetUV: [-0.04 * S, 0.06 * S],
        surfaceOffset: 0.0048,
        conformToSurface: 'auto'
    });

    // Front stereo Hazcams + LED navigation headlamps & aft hazard beacons
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`nav_light_bezel_${tag}`, makeRecessedPanel(0.18 * S, 0.095 * S, 0.07 * S, 0.018 * S, 0.028 * S, 0.006 * S), matTrim);
        hlBezel.position.set(sgn * 0.30 * S, hullCenterY + 0.10 * S, hullLen * 0.5 + 0.13 * S);
        const hlLens = makeMesh(`nav_light_lens_${tag}`, makeRoundedBox(0.13 * S, 0.055 * S, 0.022 * S, 0.008 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.30 * S, hullCenterY + 0.10 * S, hullLen * 0.5 + 0.16 * S);

        const hazCam = makeMesh(`hazcam_optic_${tag}`, makeRoundedBox(0.08 * S, 0.065 * S, 0.06 * S, 0.012 * S, 1, 2.5), matDarkMetal);
        hazCam.position.set(sgn * 0.14 * S, hullCenterY - 0.11 * S, hullLen * 0.5 + 0.15 * S);
        const hazLens = makeMesh(`hazcam_lens_${tag}`, new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.025 * S, 10), matGlass, false);
        hazLens.rotation.x = Math.PI * 0.5;
        hazLens.position.set(sgn * 0.14 * S, hullCenterY - 0.11 * S, hullLen * 0.5 + 0.18 * S);

        const beaconBase = makeMesh(`aft_beacon_base_${tag}`, makeRoundedBox(0.09 * S, 0.05 * S, 0.09 * S, 0.012 * S, 1, 2.5), matTrim);
        beaconBase.position.set(sgn * 0.42 * S, L.deckY + 0.055 * S, -hullLen * 0.44);
        const beaconLens = makeMesh(`aft_beacon_lens_${tag}`, makeRoundedBox(0.06 * S, 0.045 * S, 0.06 * S, 0.012 * S, 1, 2.5), matBeacon, false);
        beaconLens.position.set(sgn * 0.42 * S, L.deckY + 0.095 * S, -hullLen * 0.44);

        chassisPivot.add(hlBezel, hlLens, hazCam, hazLens, beaconBase, beaconLens);
    }

    // Aft MMRTG (Multi-Mission Radioisotope Thermoelectric Generator) angled upward at rear
    const rtgGroup = new THREE.Group();
    rtgGroup.name = 'mmrtg_assembly';
    rtgGroup.position.set(0, L.rtgY, L.rtgZ);
    rtgGroup.rotation.x = -0.34;
    chassisPivot.add(rtgGroup);

    const rRtg = 0.14 * S;
    const rtgLen = 0.62 * S;
    const rtgCoreGeo = makeLatheProfile([
        [0, 0], [rRtg * 0.88, 0], [rRtg, 0.04 * S],
        [rRtg, rtgLen - 0.05 * S], [rRtg * 0.72, rtgLen], [0, rtgLen]
    ], 14);
    rtgCoreGeo.rotateX(-Math.PI * 0.5);
    const rtgCore = markNamedPart(makeMesh('mmrtg_core', rtgCoreGeo, matBody));
    rtgGroup.add(rtgCore);
    rtgCoreGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.11 * S, rtgLen * 0.78, 0.005 * S, 1, 2.4));
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const fin = makeMesh(`mmrtg_fin_${i}`, finGeo, matFoil);
        const rFin = rRtg + 0.036 * S;
        fin.position.set(Math.sin(ang) * rFin, Math.cos(ang) * rFin, -rtgLen * 0.48);
        fin.rotation.z = -ang;
        rtgGroup.add(fin);
    }
    finGeo.dispose();

    const rtgGlowCap = makeMesh('mmrtg_thermal_ring', new THREE.TorusGeometry(rRtg * 0.56, 0.016 * S, 6, 12), matBeacon, false);
    rtgGlowCap.position.set(0, 0, -rtgLen + 0.02 * S);
    rtgGroup.add(rtgGlowCap);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`mmrtg_mount_strut_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.24 * S, hullCenterY + 0.08 * S, -hullLen * 0.46],
            [sgn * 0.11 * S, L.rtgY + 0.04 * S, L.rtgZ - 0.16 * S],
            0.028 * S, matTitanium, { embed: 0.025 * S, parent: chassisPivot });
    }

    // Top Differential Bar (rocker-bogie load equalizer)
    const diffPivotHub = makeMesh('differential_center_hub', makeRoundedBox(0.16 * S, 0.07 * S, 0.16 * S, 0.02 * S, 2, 2.5), matDarkMetal);
    diffPivotHub.position.set(0, L.deckY + 0.065 * S, 0.04 * S);
    chassisPivot.add(diffPivotHub);
    makeStrutBetween('differential_crossbar', [-L.bodyW * 0.56, L.deckY + 0.07 * S, 0.04 * S], [L.bodyW * 0.56, L.deckY + 0.07 * S, 0.04 * S], 0.026 * S, matTitanium, { embed: 0.02 * S, parent: chassisPivot });

    // 6-Wheeled Rocker-Bogie Suspension + Steerable Front & Rear Wheels
    const axleDefs = [
        ['f', L.frontAxleZ, true],
        ['m', L.midAxleZ, false],
        ['r', L.rearAxleZ, true]
    ];
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const mainHubPos = [sgn * (L.bodyW * 0.5 + 0.08 * S), hullCenterY - 0.06 * S, 0.12 * S];
        const bogieHubPos = [sgn * (L.trackHalfW - 0.14 * S), L.rWheel + 0.24 * S, (L.midAxleZ + L.rearAxleZ) * 0.5];
        const frontKnuckleTop = [sgn * L.trackHalfW, L.rWheel + 0.22 * S, L.frontAxleZ];
        const midKnuckleTop = [sgn * L.trackHalfW, L.rWheel + 0.18 * S, L.midAxleZ];
        const rearKnuckleTop = [sgn * L.trackHalfW, L.rWheel + 0.22 * S, L.rearAxleZ];

        const sideHub = makeMesh(`rocker_hub_${side}`, makeRoundedBox(0.11 * S, 0.13 * S, 0.15 * S, 0.024 * S, 2, 2.4), matDarkMetal);
        sideHub.position.set(...mainHubPos);
        const bogieJoint = makeMesh(`bogie_joint_${side}`, makeRoundedBox(0.09 * S, 0.09 * S, 0.11 * S, 0.022 * S, 2, 2.4), matCaliper);
        bogieJoint.position.set(...bogieHubPos);
        chassisPivot.add(sideHub, bogieJoint);

        makeStrutBetween(`rocker_fwd_arm_${side}`, mainHubPos, frontKnuckleTop, 0.032 * S, matTitanium, { embed: 0.025 * S, parent: chassisPivot });
        makeStrutBetween(`rocker_aft_arm_${side}`, mainHubPos, bogieHubPos, 0.032 * S, matTitanium, { embed: 0.025 * S, parent: chassisPivot });
        makeStrutBetween(`bogie_mid_arm_${side}`, bogieHubPos, midKnuckleTop, 0.028 * S, matTitanium, { embed: 0.025 * S, parent: chassisPivot });
        makeStrutBetween(`bogie_rear_arm_${side}`, bogieHubPos, rearKnuckleTop, 0.028 * S, matTitanium, { embed: 0.025 * S, parent: chassisPivot });
        makeStrutBetween(`diff_link_${side}`, [sgn * L.bodyW * 0.54, L.deckY + 0.07 * S, 0.04 * S], mainHubPos, 0.020 * S, matTitanium, { embed: 0.02 * S, parent: chassisPivot });

        for (const [axleTag, zPos, canSteer] of axleDefs) {
            const topY = canSteer ? L.rWheel + 0.22 * S : L.rWheel + 0.18 * S;
            const kingpinCap = makeMesh(`steering_cap_${axleTag}${side}`, makeRoundedBox(0.085 * S, 0.08 * S, 0.085 * S, 0.018 * S, 2, 2.4), matDarkMetal);
            kingpinCap.position.set(sgn * L.trackHalfW, topY, zPos);
            chassisPivot.add(kingpinCap);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-35, 35] }
                })
                : chassisPivot;

            const forkTopLocal = canSteer ? [0, topY - L.rWheel, 0] : [sgn * L.trackHalfW, topY, zPos];
            const forkHubLocal = canSteer ? [-sgn * 0.12 * S, 0, 0] : [sgn * (L.trackHalfW - 0.12 * S), L.rWheel, zPos];
            const wheelCenterLocal = canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos];

            makeStrutBetween(`wheel_fork_${axleTag}${side}`, forkTopLocal, forkHubLocal, 0.026 * S, matTitanium, { embed: 0.022 * S, parent: host });
            makeStrutBetween(`wheel_stub_${axleTag}${side}`, forkHubLocal, wheelCenterLocal, 0.030 * S, matDarkMetal, { embed: 0.025 * S, parent: host });

            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, wheelCenterLocal, {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }

    // Asymmetric Hero Focal #1: Remote Sensing Mast (RSM / Camera Head) on Front-Left
    const mastCollar = makeMesh('mast_deck_collar', makeRoundedBox(0.20 * S, 0.09 * S, 0.20 * S, 0.026 * S, 2, 2.4), matFoil);
    mastCollar.position.set(L.mastX, L.deckY + 0.06 * S, L.mastZ);
    chassisPivot.add(mastCollar);

    const mastYawPivot = markNamedPart(mountPivotAtLocal('mast_yaw_pivot', chassisPivot, [L.mastX, L.deckY + 0.08 * S, L.mastZ], {
        role: 'sensor_turret', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-170, 170] }
    }));
    const mastYawOffset = makeOffsetGroup(mastYawPivot, 'mast_yaw_offset', { rot: [0, -0.18 + openAmount * 0.28, 0] });

    const mastPoleGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.048 * S, L.mastH * 0.55],
        [0.052 * S, L.mastH * 0.58], [0.042 * S, L.mastH], [0, L.mastH]
    ], 12);
    const mastPole = makeMesh('mast_column', mastPoleGeo, matTitanium);
    mastYawOffset.add(mastPole);
    mastPoleGeo.dispose();

    const mastCable = makeMesh('mast_cable_harness', makeTaperedTube([
        [0.042 * S, 0.02 * S, -0.02 * S],
        [0.058 * S, L.mastH * 0.48, -0.04 * S],
        [0.040 * S, L.mastH * 0.94, -0.02 * S]
    ], 0.013 * S, 10, 6), matTrim);
    mastYawOffset.add(mastCable);

    const mastHeadPitchPivot = markNamedPart(mountPivotAtLocal('mast_head_pitch_pivot', mastYawOffset, [0, L.mastH, 0], {
        role: 'sensor_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 45] }
    }));
    const mastHeadOffset = makeOffsetGroup(mastHeadPitchPivot, 'mast_head_offset', { rot: [0.08 - openAmount * 0.12, 0, 0] });

    const headBox = markNamedPart(makeMesh('mast_camera_head', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.21 * S, 0.25 * S, 0.032 * S, 2, 2.4)), matBody));
    headBox.position.set(0, 0.09 * S, 0.02 * S);
    const headVisor = makeMesh('mast_head_visor', makeRoundedBox(0.41 * S, 0.042 * S, 0.28 * S, 0.012 * S, 2, 2.5), matTrim);
    headVisor.position.set(0, 0.195 * S, 0.045 * S);
    const chemBezel = makeMesh('chemcam_bezel', makeRecessedPanel(0.14 * S, 0.12 * S, 0.06 * S, 0.018 * S, 0.024 * S, 0.006 * S), matDarkMetal);
    chemBezel.position.set(0, 0.09 * S, 0.15 * S);
    const chemLens = makeMesh('chemcam_lens', new THREE.CylinderGeometry(0.038 * S, 0.038 * S, 0.028 * S, 12), matGlass, false);
    chemLens.rotation.x = Math.PI * 0.5;
    chemLens.position.set(0, 0.09 * S, 0.172 * S);
    const chemRing = makeMesh('chemcam_laser_ring', new THREE.TorusGeometry(0.044 * S, 0.009 * S, 6, 14), matLight, false);
    chemRing.position.set(0, 0.09 * S, 0.178 * S);
    mastHeadOffset.add(headBox, headVisor, chemBezel, chemLens, chemRing);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyePod = makeMesh(`mastcam_pod_${tag}`, makeRoundedBox(0.075 * S, 0.065 * S, 0.08 * S, 0.014 * S, 1, 2.5), matTrim);
        eyePod.position.set(sgn * 0.135 * S, 0.11 * S, 0.145 * S);
        const eyeGlass = makeMesh(`mastcam_lens_${tag}`, new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.024 * S, 10), matGlass, false);
        eyeGlass.rotation.x = Math.PI * 0.5;
        eyeGlass.position.set(sgn * 0.135 * S, 0.11 * S, 0.182 * S);
        mastHeadOffset.add(eyePod, eyeGlass);
    }

    // Asymmetric Hero Focal #2: High-Gain Parabolic Dish Antenna on Rear-Right
    const dishBase = makeMesh('dish_deck_pedestal', makeRoundedBox(0.16 * S, 0.14 * S, 0.16 * S, 0.022 * S, 2, 2.4), matDarkMetal);
    dishBase.position.set(L.dishX, L.deckY + 0.08 * S, L.dishZ);
    chassisPivot.add(dishBase);

    const dishYawPivot = markNamedPart(mountPivotAtLocal('dish_yaw_pivot', chassisPivot, [L.dishX, L.deckY + 0.16 * S, L.dishZ], {
        role: 'dish_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));
    const dishYawOffset = makeOffsetGroup(dishYawPivot, 'dish_yaw_offset', { rot: [0, 0.42, 0] });

    const dishYoke = makeMesh('dish_gimbal_yoke', makeRoundedBox(0.14 * S, 0.14 * S, 0.08 * S, 0.018 * S, 2, 2.4), matTitanium);
    dishYoke.position.set(0, 0.07 * S, 0);
    dishYawOffset.add(dishYoke);

    const dishPitchPivot = markNamedPart(mountPivotAtLocal('dish_pitch_pivot', dishYawOffset, [0, 0.14 * S, 0], {
        role: 'dish_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 25] }
    }));
    const dishPitchOffset = makeOffsetGroup(dishPitchPivot, 'dish_pitch_offset', { rot: [-0.46 - openAmount * 0.25, 0, 0] });

    const rDish = 0.28 * S;
    const dishGeo = makeLatheProfile([
        [0, 0.015 * S], [rDish * 0.45, 0.032 * S], [rDish * 0.85, 0.085 * S], [rDish, 0.125 * S],
        [rDish, 0.102 * S], [rDish * 0.82, 0.060 * S], [rDish * 0.42, 0.012 * S], [0, -0.008 * S]
    ], 18);
    const dishMesh = markNamedPart(makeMesh('high_gain_dish', dishGeo, matBody));
    dishMesh.position.set(0, 0.04 * S, 0);
    dishPitchOffset.add(dishMesh);
    dishGeo.dispose();

    const feedTip = makeMesh('dish_feedhorn', makeRoundedBox(0.055 * S, 0.055 * S, 0.055 * S, 0.016 * S, 1, 2.5), matFoil);
    feedTip.position.set(0, 0.24 * S, 0);
    dishPitchOffset.add(feedTip);
    for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        makeStrutBetween(`dish_feed_strut_${i}`, [Math.cos(a) * rDish * 0.72, 0.11 * S, Math.sin(a) * rDish * 0.72], [0, 0.23 * S, 0], 0.010 * S, matTitanium, { embed: 0.015 * S, parent: dishPitchOffset });
    }

    // Articulated 3-DOF Robotic Science Coring Arm (nested parent -> child chain)
    const armTurret = makeMesh('arm_shoulder_housing', makeRoundedBox(0.16 * S, 0.16 * S, 0.16 * S, 0.026 * S, 2, 2.4), matDarkMetal);
    armTurret.position.set(L.armBaseX, L.armBaseY, L.armBaseZ);
    chassisPivot.add(armTurret);

    const armShoulderPivot = markNamedPart(mountPivotAtLocal('arm_shoulder_pivot', chassisPivot, [L.armBaseX, L.armBaseY, L.armBaseZ + 0.06 * S], {
        role: 'arm_shoulder', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-65, 45], y: [-60, 60] }
    }));
    const armShoulderOffset = makeOffsetGroup(armShoulderPivot, 'arm_shoulder_offset', {
        rot: [0.22 - openAmount * 0.52, -0.35 + openAmount * 0.35, 0]
    });

    makeStrutBetween('arm_upper_boom', [0, 0, 0], [0, 0, L.armUpperLen], 0.034 * S, matTitanium, { embed: 0.02 * S, parent: armShoulderOffset });
    const elbowCap = makeMesh('arm_elbow_joint', makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.025 * S, 2, 2.4), matCaliper);
    elbowCap.position.set(0, 0, L.armUpperLen);
    armShoulderOffset.add(elbowCap);

    const armElbowPivot = markNamedPart(mountPivotAtLocal('arm_elbow_pivot', armShoulderOffset, [0, 0, L.armUpperLen], {
        role: 'arm_elbow', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 95] }
    }));
    const armElbowOffset = makeOffsetGroup(armElbowPivot, 'arm_elbow_offset', {
        rot: [0.85 - openAmount * 0.95, 0, 0]
    });

    makeStrutBetween('arm_forearm_boom', [0, 0, 0], [0, 0, L.armForeLen], 0.028 * S, matTitanium, { embed: 0.02 * S, parent: armElbowOffset });

    const armWristPivot = markNamedPart(mountPivotAtLocal('arm_wrist_pivot', armElbowOffset, [0, 0, L.armForeLen], {
        role: 'arm_wrist', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-85, 85], z: [-180, 180] }
    }));
    const armWristOffset = makeOffsetGroup(armWristPivot, 'arm_wrist_offset', {
        rot: [-0.40 + openAmount * 0.72, 0, 0]
    });

    const drillTurret = markNamedPart(makeMesh('science_drill_turret', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.16 * S, 0.18 * S, 0.026 * S, 2, 2.4)), matBody));
    drillTurret.position.set(0, 0, 0.09 * S);
    const drillBitGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.028 * S, 0.12 * S], [0.008 * S, 0.21 * S], [0, 0.22 * S]], 10);
    drillBitGeo.rotateX(Math.PI * 0.5);
    const drillBit = makeMesh('coring_drill_bit', drillBitGeo, matDarkMetal);
    drillBit.position.set(0, 0, 0.16 * S);
    const workLed = makeMesh('drill_worklight', makeRoundedBox(0.08 * S, 0.035 * S, 0.025 * S, 0.008 * S, 1, 2.5), matLight, false);
    workLed.position.set(0, 0.065 * S, 0.18 * S);
    armWristOffset.add(drillTurret, drillBit, workLed);
    drillBitGeo.dispose();

    // Structure Knob: Deployable Twin Solar Wing Arrays (adds/removes meshes)
    if (hasSolarWings) {
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const hingeX = sgn * (L.bodyW * 0.53);
            const hingeY = L.deckY + 0.02 * S;
            const hingeZ = -0.06 * S;

            const bracket = makeMesh(`solar_hinge_bracket_${side}`, makeRoundedBox(0.09 * S, 0.07 * S, 0.24 * S, 0.014 * S, 1, 2.4), matDarkMetal);
            bracket.position.set(hingeX, hingeY, hingeZ);
            chassisPivot.add(bracket);

            const wingPivot = markNamedPart(mountPivotAtLocal(`solar_${side}_pivot`, chassisPivot, [hingeX, hingeY, hingeZ], {
                role: 'solar_wing', order: 'XYZ', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-35, 15] : [-15, 35] }
            }));
            const foldAngle = (1 - openAmount) * 0.34;
            const wingOffset = makeOffsetGroup(wingPivot, `solar_${side}_offset`, { rot: [0, 0, sgn * (-0.06 - foldAngle)] });

            const frameMesh = makeMesh(`solar_wing_frame_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.wingW, 0.042 * S, L.wingD, 0.012 * S, 2, 2.5)), matTitanium);
            frameMesh.position.set(sgn * (L.wingW * 0.5 + 0.02 * S), 0, 0);
            const cellPlate = makeMesh(`solar_wing_cells_${side}`, makeRoundedBox(L.wingW * 0.90, 0.022 * S, L.wingD * 0.92, 0.006 * S, 1, 2.5), matTrim);
            cellPlate.position.set(sgn * (L.wingW * 0.5 + 0.02 * S), 0.022 * S, 0);
            wingOffset.add(frameMesh, cellPlate);

            mountSurfaceDecal(`solar_grid_decal_${side}`, cellPlate, decalSolar, [L.wingW * 0.86, L.wingD * 0.88], {
                face: '+y',
                surfaceOffset: 0.0045,
                conformToSurface: 'auto'
            });
        }
    }

    // Standard Sockets & Colliders
    addSocket('driver_seat', chassisPivot, [0, L.deckY + 0.05 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('claw_tip', armWristOffset, [0, 0, 0.38 * S], [0, 0, 0], { accepts: ['tool', 'vfx_impact'] });
    addSocket('pintle_mount', chassisPivot, [0.22 * S, L.deckY + 0.05 * S, -0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([hullMesh, deckMesh, bellyMesh], { name: 'col_rover_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_rover_mast', type: 'box', parentNode: chassisPivot,
        center: [L.mastX, L.deckY + L.mastH * 0.55, L.mastZ],
        halfExtents: [0.22 * S, L.mastH * 0.58, 0.18 * S],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_rover_rtg', type: 'box', parentNode: chassisPivot,
        center: [0, L.rtgY + 0.10 * S, L.rtgZ - 0.24 * S],
        rot: [-0.34, 0, 0],
        halfExtents: [0.22 * S, 0.22 * S, 0.34 * S],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}