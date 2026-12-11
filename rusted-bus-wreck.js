// Asset: rusted_bus_wreck | Pack: post_apocalyptic | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'rusted_bus_wreck',
    name: 'Rusted Bus Wreck',
    pack: 'post_apocalyptic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['post_apocalyptic', 'wreck', 'bus', 'ruin', 'shelter', 'wasteland', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rust_school', options: ['rust_school', 'metro_teal', 'olive_convoy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        busLength: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.4, step: 0.4 },
        hasRoofCampAndBarricade: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'School Bus Outpost', values: { colorway: 'rust_school', accentColor: '', busLength: 5.6, hasRoofCampAndBarricade: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stripped Minibus Hull', values: { colorway: 'rust_school', accentColor: '', busLength: 4.8, hasRoofCampAndBarricade: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Long Metro Fortress', values: { colorway: 'metro_teal', accentColor: '', busLength: 6.4, hasRoofCampAndBarricade: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Shelter', values: { colorway: 'olive_convoy', accentColor: '#FF9E2C', busLength: 6.0, hasRoofCampAndBarricade: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Wasteland Shell', values: { colorway: 'metro_teal', accentColor: '#00E5FF', busLength: 5.2, hasRoofCampAndBarricade: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['scrap_barricade_wall', 'wasteland_watchtower', 'rusted_fuel_drum', 'collapsed_overpass_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeGroup,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rust_school', 'metro_teal', 'olive_convoy'], 'rust_school');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const busLength = clamp(options.busLength, 4.8, 6.4, 5.6);
    const hasRoofCampAndBarricade = options.hasRoofCampAndBarricade !== undefined ? Boolean(options.hasRoofCampAndBarricade) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, busLength, hasRoofCampAndBarricade, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rust_school: { body: '#C98A32', stripe: '#3A3E44', rust: '#8B4226', steel: '#4A515B', tarp: '#7A593E', scrub: '#677B46', glow: '#FF9E2C' },
        metro_teal: { body: '#437A7E', stripe: '#D9C9A8', rust: '#8E4628', steel: '#454C56', tarp: '#8C4E38', scrub: '#5A7348', glow: '#FF9E2C' },
        olive_convoy: { body: '#666E4B', stripe: '#C8B074', rust: '#843E24', steel: '#3E444D', tarp: '#5E6450', scrub: '#787248', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.rust_school;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hasRoofCampAndBarricade,
        plinthW: 4.35 * S,
        plinthH: 0.24 * S,
        plinthD: (busLength + 1.55) * S,
        busW: 2.18 * S,
        busL: busLength * S,
        lowerH: 1.02 * S,
        upperH: 1.06 * S,
        crownH: 0.24 * S,
        hoodL: 0.88 * S,
        hoodW: 1.72 * S,
        hoodH: 0.86 * S,
        rWheel: 0.44 * S,
        tireW: 0.30 * S,
        axleFrontZ: (busLength * 0.5 - 0.92) * S,
        axleRearZ: -(busLength * 0.5 - 1.05) * S,
        hullBaseY: 0.62 * S,
        tiltZ: 0.058,
        tiltX: 0.022
    });

    const matAsphalt = makeMat('mat_wreck_asphalt', 'stone_mineral', { color: '#3E424A', roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matDirt = makeMat('mat_wreck_dirt', 'stone_mineral', { color: '#7D6A52', roughness: 0.92, metalness: 0.01, microKind: 'stone' });
    const matBody = makeMat('mat_bus_body', 'primary_surface', { color: pal.body, roughness: 0.56, metalness: 0.14, weathering: roleProfile.weatheringPreset, microKind: 'panel_lines' });
    const matStripe = makeMat('mat_bus_stripe', 'secondary_trim', { color: pal.stripe, roughness: 0.64, metalness: 0.08, weathering: 'subtle' });
    const matRust = makeMat('mat_bus_rust', 'secondary_trim', { color: pal.rust, roughness: 0.84, metalness: 0.18, weathering: 'subtle', microKind: 'metal' });
    const matSteel = makeMat('mat_bus_steel', 'metal_hardware', { color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86, microKind: 'metal' });
    const matRubber = makeMat('mat_bus_rubber', 'secondary_trim', { color: '#292D33', roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matWood = makeMat('mat_bus_wood', 'wood_natural', { color: '#7E5736', roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matCloth = makeMat('mat_bus_tarp', 'cloth_accent', { color: pal.tarp, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matScrub = makeMat('mat_bus_scrub', 'primary_surface', { color: pal.scrub, roughness: 0.84, metalness: 0.02 });
    const matGlass = makeMat('mat_bus_glass', 'glass_clear', { color: '#7CA6B2', roughness: 0.14, metalness: 0.16, transparent: true, opacity: 0.56, depthWrite: false });
    const matGlow = makeMat('mat_bus_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rust_school;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bus_body) matByName.mat_bus_body.color.set(p.body);
        if (matByName.mat_bus_stripe) matByName.mat_bus_stripe.color.set(p.stripe);
        if (matByName.mat_bus_rust) matByName.mat_bus_rust.color.set(p.rust);
        if (matByName.mat_bus_steel) matByName.mat_bus_steel.color.set(p.steel);
        if (matByName.mat_bus_tarp) matByName.mat_bus_tarp.color.set(p.tarp);
        if (matByName.mat_bus_scrub) matByName.mat_bus_scrub.color.set(p.scrub);
        if (matByName.mat_bus_glow) {
            matByName.mat_bus_glow.color.set(g);
            setDayEmissive(matByName.mat_bus_glow, g, 0.20);
            setNightEmissive(matByName.mat_bus_glow, g, 1.55);
        }
    });

    const plinth = markNamedPart(makeMesh('wreck_asphalt_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matAsphalt));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const roadLineMat = makeCanvasDecal('mat_road_markings', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#C9A84C';
        ctx2d.globalAlpha = 0.72;
        ctx2d.fillRect(w * 0.46, h * 0.06, w * 0.08, h * 0.24);
        ctx2d.fillRect(w * 0.46, h * 0.42, w * 0.08, h * 0.22);
        ctx2d.fillRect(w * 0.46, h * 0.74, w * 0.08, h * 0.20);
        ctx2d.strokeStyle = '#262930';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.14, h * 0.22);
        ctx2d.lineTo(w * 0.42, h * 0.34);
        ctx2d.lineTo(w * 0.68, h * 0.28);
        ctx2d.moveTo(w * 0.26, h * 0.76);
        ctx2d.lineTo(w * 0.56, h * 0.68);
        ctx2d.lineTo(w * 0.84, h * 0.82);
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.90, metalness: 0.02 });
    mountSurfaceDecal('plinth_road_stripes', plinth, roadLineMat, [L.plinthW * 0.78, L.plinthD * 0.86], { face: '+y', surfaceOffset: 0.006 * S, parent: animGroup });

    const dirtGeo = makeSmoothBlob(0.55 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.45, scaleY: 0.34, scaleZ: 1.65 });
    for (const [mi, mx, mz, ry] of [
        [1, -L.busW * 0.52, L.axleRearZ - 0.15 * S, 0.35],
        [2, L.busW * 0.48, L.axleFrontZ + 0.20 * S, -0.42],
        [3, -0.35 * S, -L.busL * 0.46, 0.18]
    ]) {
        const mound = makeMesh(`wreck_dirt_mound_${mi}`, dirtGeo, matDirt);
        mound.position.set(mx, L.plinthH + 0.06 * S, mz);
        mound.rotation.y = ry;
        animGroup.add(mound);
    }
    dirtGeo.dispose();

    const busHullGroup = makeGroup('bus_wreck_hull');
    busHullGroup.position.set(0, L.plinthH + L.hullBaseY, -0.18 * S);
    busHullGroup.rotation.set(L.tiltX, 0, L.tiltZ);
    animGroup.add(busHullGroup);

    const chassisRailGeo = makeRoundedBox(L.busW * 0.68, 0.18 * S, L.busL + L.hoodL * 0.6, 0.03 * S, 1, 2.5);
    const chassisRail = markNamedPart(makeMesh('bus_chassis_frame', chassisRailGeo, matRust));
    chassisRail.position.set(0, -0.06 * S, L.hoodL * 0.22);
    busHullGroup.add(chassisRail);

    const lowerBody = markNamedPart(makeMesh('bus_lower_hull', makeRoundedBox(L.busW, L.lowerH, L.busL, 0.12 * S, 2, 2.45), matBody));
    lowerBody.position.set(0, L.lowerH * 0.5, 0);
    busHullGroup.add(lowerBody);

    const rubRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.15 * S, L.busL - 0.22 * S, 0.02 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`bus_rub_rail_${sgn > 0 ? 'l' : 'r'}`, rubRailGeo, matStripe);
        rail.position.set(sgn * (L.busW * 0.5 + 0.015 * S), L.lowerH * 0.68, 0);
        busHullGroup.add(rail);
    }
    rubRailGeo.dispose();

    const upperBaseY = L.lowerH - 0.03 * S;
    const upperBody = markNamedPart(makeMesh('bus_upper_cabin', makeRoundedBox(L.busW - 0.06 * S, L.upperH, L.busL - 0.08 * S, 0.10 * S, 2, 2.45, 0.93), matBody));
    upperBody.position.set(0, upperBaseY + L.upperH * 0.5, 0);
    busHullGroup.add(upperBody);

    const roofBaseY = upperBaseY + L.upperH - 0.04 * S;
    const roofCrown = markNamedPart(makeMesh('bus_roof_crown', makeRoundedBox(L.busW * 0.88, L.crownH, L.busL * 0.94, 0.10 * S, 2, 2.35, 0.86), matRust));
    roofCrown.position.set(0, roofBaseY + L.crownH * 0.5, 0);
    busHullGroup.add(roofCrown);

    const hoodZ = L.busL * 0.5 + L.hoodL * 0.44;
    const hoodMesh = markNamedPart(makeMesh('bus_engine_hood', makeRoundedBox(L.hoodW, L.hoodH, L.hoodL, 0.11 * S, 2, 2.42, 0.91), matBody));
    hoodMesh.position.set(0, L.hoodH * 0.5 + 0.06 * S, hoodZ);
    busHullGroup.add(hoodMesh);

    const grilleMesh = markNamedPart(makeMesh('bus_radiator_grille', makeRecessedPanel(1.06 * S, 0.52 * S, 0.14 * S, 0.08 * S, 0.09 * S, 0.016 * S), matSteel));
    grilleMesh.position.set(0, 0.46 * S, L.busL * 0.5 + L.hoodL * 0.88);
    busHullGroup.add(grilleMesh);

    const grilleBarGeo = makeRoundedBox(0.86 * S, 0.045 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    for (let bi = 0; bi < 4; bi++) {
        const bar = makeMesh(`bus_grille_slat_${bi + 1}`, grilleBarGeo, matRust);
        bar.position.set(0, 0.30 * S + bi * 0.105 * S, L.busL * 0.5 + L.hoodL * 0.92);
        busHullGroup.add(bar);
    }
    grilleBarGeo.dispose();

    const frontBumper = markNamedPart(makeMesh('bus_front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.busW + 0.14 * S, 0.24 * S, 0.26 * S, 0.04 * S, 2, 2.5)), matSteel));
    frontBumper.position.set(0, 0.14 * S, L.busL * 0.5 + L.hoodL + 0.04 * S);
    frontBumper.rotation.z = -0.04;
    busHullGroup.add(frontBumper);

    const rearBumper = markNamedPart(makeMesh('bus_rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.busW + 0.12 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matSteel));
    rearBumper.position.set(0, 0.14 * S, -(L.busL * 0.5 + 0.08 * S));
    rearBumper.rotation.z = 0.05;
    busHullGroup.add(rearBumper);

    const rHeadlight = 0.13 * S;
    const hlBezelGeo = makeLatheProfile([[0, 0], [rHeadlight, 0], [rHeadlight, 0.10 * S], [rHeadlight * 0.78, 0.12 * S], [0, 0.12 * S]], 12);
    const hlLensGeo = makeLatheProfile([[0, 0], [rHeadlight * 0.76, 0], [rHeadlight * 0.72, 0.05 * S], [0, 0.06 * S]], 12);
    for (const [side, sx, intact] of [['l', 1, true], ['r', -1, false]]) {
        const bezel = makeMesh(`bus_headlight_bezel_${side}`, hlBezelGeo, matSteel);
        bezel.position.set(sx * (L.hoodW * 0.38), 0.54 * S, L.busL * 0.5 + L.hoodL * 0.84);
        bezel.rotation.x = Math.PI * 0.5 + (intact ? 0 : 0.18);
        if (!intact) bezel.rotation.z = 0.22;
        busHullGroup.add(bezel);
        const lens = makeMesh(`bus_headlight_lens_${side}`, hlLensGeo, intact ? matGlow : matRust, false);
        lens.position.set(sx * (L.hoodW * 0.38), 0.54 * S, L.busL * 0.5 + L.hoodL * 0.90);
        lens.rotation.x = Math.PI * 0.5 + (intact ? 0 : 0.18);
        busHullGroup.add(lens);
    }
    hlBezelGeo.dispose(); hlLensGeo.dispose();

    const windshield = markNamedPart(makeMesh('bus_windshield_bay', makeRecessedPanel(L.busW * 0.82, 0.76 * S, 0.18 * S, 0.09 * S, 0.11 * S, 0.018 * S), matSteel));
    windshield.position.set(0, upperBaseY + 0.54 * S, L.busL * 0.5 - 0.02 * S);
    busHullGroup.add(windshield);

    const wsGlass = makeMesh('bus_windshield_glass', makeRoundedBox(L.busW * 0.68, 0.58 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlass, false);
    wsGlass.position.set(0, upperBaseY + 0.54 * S, L.busL * 0.5 + 0.01 * S);
    busHullGroup.add(wsGlass);

    const wsMullion = makeMesh('bus_windshield_mullion', makeRoundedBox(0.08 * S, 0.68 * S, 0.08 * S, 0.015 * S, 1, 2.5), matSteel);
    wsMullion.position.set(0, upperBaseY + 0.54 * S, L.busL * 0.5 + 0.05 * S);
    busHullGroup.add(wsMullion);

    makeStrutBetween('bus_wiper_l', [0.18 * S, upperBaseY + 0.22 * S, L.busL * 0.5 + 0.08 * S], [0.58 * S, upperBaseY + 0.60 * S, L.busL * 0.5 + 0.08 * S], 0.016 * S, matSteel, { parent: busHullGroup, embed: 0.01 * S });
    makeStrutBetween('bus_wiper_r', [-0.22 * S, upperBaseY + 0.22 * S, L.busL * 0.5 + 0.08 * S], [-0.62 * S, upperBaseY + 0.34 * S, L.busL * 0.5 + 0.08 * S], 0.016 * S, matSteel, { parent: busHullGroup, embed: 0.01 * S });

    const destBox = markNamedPart(makeMesh('bus_destination_box', makeRoundedBox(L.busW * 0.64, 0.24 * S, 0.22 * S, 0.03 * S, 2, 2.4), matSteel));
    destBox.position.set(0, roofBaseY + 0.12 * S, L.busL * 0.5 - 0.04 * S);
    busHullGroup.add(destBox);

    const destDecalMat = makeCanvasDecal('mat_bus_route_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#24282E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D68A2E';
        ctx2d.fillRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#1E2228';
        ctx2d.fillRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = '#F2C14E';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ROUTE 44 · OUTPOST', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 160, roughness: 0.42, metalness: 0.10 });
    mountSurfaceDecal('bus_route_sign_decal', destBox, destDecalMat, [L.busW * 0.56, 0.17 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: busHullGroup });

    const bayCount = 3;
    const baySpanZ = L.busL - 1.35 * S;
    const bayW = Math.min(1.06 * S, (baySpanZ / bayCount) - 0.18 * S);
    const sideWinLGeo = makeRecessedPanel(0.16 * S, 0.72 * S, bayW, 0.08 * S, 0.10 * S, 0.015 * S, { upAxis: '+x' });
    const sideWinRGeo = makeRecessedPanel(0.16 * S, 0.72 * S, bayW, 0.08 * S, 0.10 * S, 0.015 * S, { upAxis: '-x' });
    const sideGlassGeo = makeRoundedBox(0.03 * S, 0.54 * S, bayW * 0.78, 0.008 * S, 1, 2.5);
    const boardGeo = makeRoundedBox(0.05 * S, 0.14 * S, bayW + 0.14 * S, 0.012 * S, 1, 2.5);

    const winY = upperBaseY + 0.52 * S;
    const sideHalfX = (L.busW - 0.06 * S) * 0.5 * 0.965;
    for (let i = 0; i < bayCount; i++) {
        const bz = -baySpanZ * 0.5 + (i + 0.5) * (baySpanZ / bayCount) - 0.18 * S;
        const winL = makeMesh(`bus_win_l_${i + 1}`, sideWinLGeo, matSteel);
        winL.position.set(sideHalfX + 0.02 * S, winY, bz);
        busHullGroup.add(winL);
        if (i !== 1) {
            const gl = makeMesh(`bus_win_glass_l_${i + 1}`, sideGlassGeo, i === 2 ? matGlow : matGlass, false);
            gl.position.set(sideHalfX + 0.04 * S, winY, bz);
            busHullGroup.add(gl);
        } else {
            for (const [pi, dy, rx] of [[1, 0.14 * S, 0.08], [2, -0.14 * S, -0.06]]) {
                const plank = makeMesh(`bus_board_l_${pi}`, boardGeo, matWood);
                plank.position.set(sideHalfX + 0.09 * S, winY + dy, bz);
                plank.rotation.x = rx;
                busHullGroup.add(plank);
            }
        }

        const winR = makeMesh(`bus_win_r_${i + 1}`, sideWinRGeo, matSteel);
        winR.position.set(-(sideHalfX + 0.02 * S), winY, bz);
        busHullGroup.add(winR);
        if (i === 0) {
            for (const [pi, dy, rx] of [[1, 0.15 * S, -0.07], [2, -0.12 * S, 0.09]]) {
                const plank = makeMesh(`bus_board_r_${pi}`, boardGeo, matWood);
                plank.position.set(-(sideHalfX + 0.09 * S), winY + dy, bz);
                plank.rotation.x = rx;
                busHullGroup.add(plank);
            }
        } else {
            const gr = makeMesh(`bus_win_glass_r_${i + 1}`, sideGlassGeo, matGlass, false);
            gr.position.set(-(sideHalfX + 0.04 * S), winY, bz);
            busHullGroup.add(gr);
        }
    }
    sideWinLGeo.dispose(); sideWinRGeo.dispose(); sideGlassGeo.dispose(); boardGeo.dispose();

    const entryDoor = markNamedPart(makeMesh('bus_entry_door', makeRecessedPanel(0.22 * S, 1.58 * S, 0.78 * S, 0.09 * S, 0.16 * S, 0.018 * S, { upAxis: '+x' }), matSteel));
    entryDoor.position.set(L.busW * 0.5 - 0.02 * S, 0.94 * S, L.busL * 0.5 - 0.62 * S);
    busHullGroup.add(entryDoor);

    const lanternBody = markNamedPart(makeMesh('bus_entry_lantern', makeRoundedBox(0.16 * S, 0.24 * S, 0.16 * S, 0.03 * S, 1, 2.4), matGlow, false));
    lanternBody.position.set(L.busW * 0.5 + 0.02 * S, 0.34 * S, L.busL * 0.5 - 0.62 * S);
    busHullGroup.add(lanternBody);

    const rearDoor = markNamedPart(makeMesh('bus_rear_exit_door', makeRecessedPanel(0.92 * S, 1.56 * S, 0.20 * S, 0.09 * S, 0.12 * S, 0.018 * S, { upAxis: '-z' }), matRust));
    rearDoor.position.set(0, 1.02 * S, -(L.busL * 0.5 - 0.02 * S));
    busHullGroup.add(rearDoor);

    const rearWin = makeMesh('bus_rear_window', makeRoundedBox(0.66 * S, 0.52 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlass, false);
    rearWin.position.set(0, 1.40 * S, -(L.busL * 0.5 + 0.01 * S));
    busHullGroup.add(rearWin);

    const tailGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.09 * S, 0.08 * S], [0, 0.08 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tl = makeMesh(`bus_taillight_${sgn > 0 ? 'l' : 'r'}`, tailGeo, matRust);
        tl.position.set(sgn * (L.busW * 0.36), 0.72 * S, -(L.busL * 0.5 + 0.02 * S));
        tl.rotation.x = -Math.PI * 0.5;
        busHullGroup.add(tl);
    }
    tailGeo.dispose();

    const rearDecalMat = makeCanvasDecal('mat_rear_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B2E34';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D99B2B';
        for (let sx = -h; sx < w + h; sx += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h);
            ctx2d.lineTo(sx + 32, h);
            ctx2d.lineTo(sx + 32 + h * 0.6, 0);
            ctx2d.lineTo(sx + h * 0.6, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1E2024';
        ctx2d.fillRect(w * 0.14, h * 0.22, w * 0.72, h * 0.56);
        ctx2d.fillStyle = '#F2E5C6';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('STAY CLEAR', w * 0.5, h * 0.52, w * 0.66);
    }, { width: 512, height: 180, roughness: 0.62, metalness: 0.08 });
    mountSurfaceDecal('bus_rear_warning_decal', rearDoor, rearDecalMat, [0.74 * S, 0.26 * S], { face: '-z', offsetUV: [0, -0.34 * S], surfaceOffset: 0.008 * S, parent: busHullGroup });

    const exhaustPipe = makeMesh('bus_exhaust_pipe', makeTaperedTube([
        [-0.48 * S, -0.02 * S, -L.busL * 0.34],
        [-0.56 * S, -0.08 * S, -L.busL * 0.48],
        [-0.64 * S, -0.05 * S, -L.busL * 0.57]
    ], [0.065 * S, 0.06 * S, 0.055 * S], 10, 8), matRust);
    busHullGroup.add(exhaustPipe);

    const rustPatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, 0.54 * S, 0.92 * S, 0.014 * S, 1, 2.5));
    const rustPatchL = makeMesh('bus_rust_patch_l', rustPatchGeo, matRust);
    rustPatchL.position.set(L.busW * 0.5 + 0.01 * S, 0.44 * S, -0.45 * S);
    rustPatchL.rotation.x = 0.04;
    const rustPatchR = makeMesh('bus_rust_patch_r', rustPatchGeo, matRust);
    rustPatchR.position.set(-(L.busW * 0.5 + 0.01 * S), 0.48 * S, 0.52 * S);
    rustPatchR.rotation.x = -0.05;
    busHullGroup.add(rustPatchL, rustPatchR);
    rustPatchGeo.dispose();

    const wheelGeo = makeLatheProfile([
        [0, -L.tireW * 0.5],
        [L.rWheel * 0.86, -L.tireW * 0.5],
        [L.rWheel, -L.tireW * 0.34],
        [L.rWheel, L.tireW * 0.34],
        [L.rWheel * 0.86, L.tireW * 0.5],
        [0, L.tireW * 0.5]
    ], 16);
    const hubGeo = makeLatheProfile([
        [0, -L.tireW * 0.52],
        [L.rWheel * 0.52, -L.tireW * 0.52],
        [L.rWheel * 0.52, L.tireW * 0.52],
        [0, L.tireW * 0.52]
    ], 12);

    const wheelX = L.busW * 0.46;
    const wheelY = L.plinthH + L.rWheel * 0.82;
    for (const [wName, wx, wz, hasTire] of [
        ['fl', wheelX, L.axleFrontZ - 0.18 * S, true],
        ['fr', -wheelX, L.axleFrontZ - 0.18 * S, true],
        ['rl', wheelX, L.axleRearZ - 0.18 * S, true],
        ['rr', -wheelX, L.axleRearZ - 0.18 * S, false]
    ]) {
        if (hasTire) {
            const tire = markNamedPart(makeMesh(`bus_tire_${wName}`, wheelGeo, matRubber));
            tire.position.set(wx, wheelY, wz);
            tire.rotation.z = Math.PI * 0.5;
            const hub = makeMesh(`bus_hub_${wName}`, hubGeo, matSteel);
            hub.position.set(wx, wheelY, wz);
            hub.rotation.z = Math.PI * 0.5;
            animGroup.add(tire, hub);
        } else {
            const drum = makeMesh('bus_brake_drum_rr', hubGeo, matRust);
            drum.position.set(wx * 0.92, wheelY + 0.04 * S, wz);
            drum.rotation.z = Math.PI * 0.5;
            animGroup.add(drum);
            const blockGeo = makeRoundedBox(0.46 * S, 0.20 * S, 0.36 * S, 0.025 * S, 1, 2.5);
            const b1 = makeMesh('wreck_crib_block_1', blockGeo, matAsphalt);
            b1.position.set(wx * 0.92, L.plinthH + 0.10 * S, wz);
            b1.rotation.y = 0.14;
            const b2 = makeMesh('wreck_crib_block_2', blockGeo, matAsphalt);
            b2.position.set(wx * 0.92, L.plinthH + 0.29 * S, wz);
            b2.rotation.y = -0.18;
            animGroup.add(b1, b2);
            blockGeo.dispose();
        }
    }
    wheelGeo.dispose(); hubGeo.dispose();

    makeStrutBetween('bus_axle_front', [-wheelX, wheelY, L.axleFrontZ - 0.18 * S], [wheelX, wheelY, L.axleFrontZ - 0.18 * S], 0.075 * S, matSteel, { parent: animGroup, embed: 0.04 * S });
    makeStrutBetween('bus_axle_rear', [-wheelX * 0.92, wheelY, L.axleRearZ - 0.18 * S], [wheelX, wheelY, L.axleRearZ - 0.18 * S], 0.08 * S, matSteel, { parent: animGroup, embed: 0.04 * S });

    const scrubGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.15 });
    for (const [si, sx, sz, sc] of [
        [1, L.busW * 0.5 + 0.38 * S, -L.busL * 0.34, 1.1],
        [2, -(L.busW * 0.5 + 0.36 * S), L.busL * 0.38, 0.95],
        [3, 0.78 * S, -(L.busL * 0.5 + 0.38 * S), 1.05],
        [4, -0.82 * S, L.busL * 0.5 + 0.54 * S, 0.85]
    ]) {
        const bush = makeMesh(`wreck_scrub_${si}`, scrubGeo, matScrub);
        bush.position.set(sx, L.plinthH + 0.16 * S * sc, sz);
        bush.scale.set(sc, sc, sc);
        bush.rotation.y = rand() * Math.PI;
        animGroup.add(bush);
    }
    scrubGeo.dispose();

    if (L.hasRoofCampAndBarricade) {
        const rackY = roofBaseY + L.crownH + 0.14 * S;
        const rackHalfW = L.busW * 0.36;
        const rackZ0 = -L.busL * 0.34;
        const rackZ1 = L.busL * 0.24;
        for (const sx of [-1, 1]) {
            makeStrutBetween(`roof_rack_rail_${sx > 0 ? 'l' : 'r'}`, [sx * rackHalfW, rackY, rackZ0], [sx * rackHalfW, rackY, rackZ1], 0.028 * S, matSteel, { parent: busHullGroup, embed: 0.02 * S });
            for (const sz of [rackZ0, (rackZ0 + rackZ1) * 0.5, rackZ1]) {
                makeStrutBetween(`roof_rack_post_${sx > 0 ? 'l' : 'r'}_${Math.round((sz + 5) * 10)}`, [sx * rackHalfW, roofBaseY + L.crownH - 0.04 * S, sz], [sx * rackHalfW, rackY, sz], 0.024 * S, matSteel, { parent: busHullGroup, embed: 0.02 * S });
            }
        }
        makeStrutBetween('roof_rack_cross_f', [-rackHalfW, rackY, rackZ1], [rackHalfW, rackY, rackZ1], 0.026 * S, matSteel, { parent: busHullGroup, embed: 0.02 * S });
        makeStrutBetween('roof_rack_cross_b', [-rackHalfW, rackY, rackZ0], [rackHalfW, rackY, rackZ0], 0.026 * S, matSteel, { parent: busHullGroup, embed: 0.02 * S });

        const roofCrate = markNamedPart(makeMesh('roof_supply_crate', makeRoundedBox(0.76 * S, 0.44 * S, 0.68 * S, 0.03 * S, 2, 2.45), matWood));
        roofCrate.position.set(0.24 * S, roofBaseY + L.crownH + 0.20 * S, -0.45 * S);
        roofCrate.rotation.y = 0.16;
        busHullGroup.add(roofCrate);

        const spareGeo = makeLatheProfile([
            [0, -0.14 * S], [0.36 * S, -0.14 * S], [0.40 * S, -0.09 * S],
            [0.40 * S, 0.09 * S], [0.36 * S, 0.14 * S], [0, 0.14 * S]
        ], 14);
        const spareTire = markNamedPart(makeMesh('roof_spare_tire', spareGeo, matRubber));
        spareTire.position.set(-0.28 * S, roofBaseY + L.crownH + 0.14 * S, 0.42 * S);
        spareTire.rotation.z = 0.08;
        busHullGroup.add(spareTire);
        spareGeo.dispose();

        const mastTopY = roofBaseY + L.crownH + 1.05 * S;
        makeStrutBetween('roof_beacon_mast', [-0.46 * S, roofBaseY + L.crownH - 0.06 * S, -L.busL * 0.28], [-0.46 * S, mastTopY, -L.busL * 0.28], 0.032 * S, matSteel, { parent: busHullGroup, embed: 0.03 * S });
        const beaconDome = markNamedPart(makeMesh('roof_hazard_beacon', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.10 * S, 0.14 * S], [0, 0.18 * S]], 12), matGlow, false));
        beaconDome.position.set(-0.46 * S, mastTopY - 0.02 * S, -L.busL * 0.28);
        busHullGroup.add(beaconDome);

        const tarpGeo = makeSubdividedSheet(2.15 * S, 1.38 * S, 0.04 * S, { segX: 8, segY: 6, topWidthRatio: 0.96, bottomWidthRatio: 1.04, curveZ: 0.14 * S, pleatAmp: 0.035 * S, pleatCount: 4, centered: true });
        const tarpMesh = markNamedPart(makeMesh('side_shelter_tarp', tarpGeo, matCloth));
        tarpMesh.position.set(-(L.busW * 0.5 + 0.56 * S), L.plinthH + 2.28 * S, -0.30 * S);
        tarpMesh.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.5 + 0.34);
        animGroup.add(tarpMesh);

        for (const [pi, pz] of [[1, -1.25 * S], [2, 0.65 * S]]) {
            makeStrutBetween(`tarp_support_pole_${pi}`, [-(L.busW * 0.5 + 1.12 * S), L.plinthH - 0.02 * S, pz], [-(L.busW * 0.5 + 1.08 * S), L.plinthH + 2.02 * S, pz], 0.032 * S, matSteel, { parent: animGroup, embed: 0.04 * S });
        }

        const barricadeShield = markNamedPart(makeMesh('scrap_barricade_shield', bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.88 * S, 0.12 * S, 0.025 * S, 2, 2.5)), matRust));
        barricadeShield.position.set(1.12 * S, L.plinthH + 0.44 * S, L.plinthD * 0.5 - 0.42 * S);
        barricadeShield.rotation.set(-0.18, -0.32, 0.04);
        animGroup.add(barricadeShield);
        makeStrutBetween('barricade_brace_l', [0.76 * S, L.plinthH, L.plinthD * 0.5 - 0.72 * S], [0.84 * S, L.plinthH + 0.64 * S, L.plinthD * 0.5 - 0.48 * S], 0.032 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('barricade_brace_r', [1.32 * S, L.plinthH, L.plinthD * 0.5 - 0.58 * S], [1.38 * S, L.plinthH + 0.64 * S, L.plinthD * 0.5 - 0.34 * S], 0.032 * S, matSteel, { parent: animGroup, embed: 0.03 * S });

        const signBaseX = L.busW * 0.5 + 0.32 * S;
        const signBaseZ = L.busL * 0.28;
        makeStrutBetween('sign_bracket_arm', [L.busW * 0.44, roofBaseY + 0.08 * S, signBaseZ], [signBaseX + 0.52 * S, roofBaseY + 0.08 * S, signBaseZ], 0.032 * S, matSteel, { parent: busHullGroup, embed: 0.03 * S });
        const signBoard = markNamedPart(makeMesh('wasteland_hanging_sign', makeRoundedBox(0.68 * S, 0.44 * S, 0.08 * S, 0.02 * S, 2, 2.5), matWood));
        signBoard.position.set(signBaseX + 0.16 * S, roofBaseY - 0.34 * S, signBaseZ);
        busHullGroup.add(signBoard);
        for (const dx of [-0.20 * S, 0.20 * S]) {
            makeStrutBetween(`sign_chain_${dx > 0 ? 'outer' : 'inner'}`, [signBaseX + 0.16 * S + dx, roofBaseY + 0.08 * S, signBaseZ], [signBaseX + 0.16 * S + dx, roofBaseY - 0.12 * S, signBaseZ], 0.013 * S, matSteel, { parent: busHullGroup, embed: 0.015 * S });
        }

        const signDecalMat = makeCanvasDecal('mat_outpost_sign_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#5A3A22';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(16, 16, w - 32, h - 32);
            ctx2d.fillStyle = '#F5E6C8';
            ctx2d.font = 'bold 84px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('SAFE ZONE', w * 0.5, h * 0.40, w - 64);
            ctx2d.fillStyle = '#FF9E2C';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.fillText('OUTPOST 44', w * 0.5, h * 0.72, w - 64);
        }, { width: 512, height: 320, roughness: 0.70, metalness: 0.04 });
        mountSurfaceDecal('outpost_sign_front', signBoard, signDecalMat, [0.58 * S, 0.36 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: busHullGroup });
        mountSurfaceDecal('outpost_sign_back', signBoard, signDecalMat, [0.58 * S, 0.36 * S], { face: '-z', surfaceOffset: 0.006 * S, parent: busHullGroup });
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 - 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.plinthH + L.hullBaseY + roofBaseY + L.crownH + 0.08 * S, -0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.busW * 0.5 + 0.10 * S, L.plinthH + 1.38 * S, 0.25 * S], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider(plinth, { name: 'col_wreck_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(busHullGroup, { name: 'col_bus_wreck_hull', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}