// Asset: school_bus_stop | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Vinyl-chibi campus bus shelter with ergonomic slatted bench, school bus sign pole, optional timetable lightbox kiosk & planter/bin.

export const meta = {
    id: 'school_bus_stop',
    name: 'School Bus Stop',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_shelter', 'campus_signage', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['school', 'bus_stop', 'campus', 'shelter', 'bench', 'signage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'school_yellow', options: ['school_yellow', 'campus_navy', 'meadow_green'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 3.10, min: 2.50, max: 3.80, step: 0.15 },
        hasTimetableKiosk: { type: 'boolean', group: 'structure', default: true },
        hasTrashBinAndPlanter: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic School Yellow Stop',
            values: { colorway: 'school_yellow', accentColor: '', widthSpan: 3.10, hasTimetableKiosk: true, hasTrashBinAndPlanter: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Campus Shelter',
            values: { colorway: 'campus_navy', accentColor: '', widthSpan: 2.50, hasTimetableKiosk: false, hasTrashBinAndPlanter: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Academy Transit Hub',
            values: { colorway: 'meadow_green', accentColor: '', widthSpan: 3.80, hasTimetableKiosk: true, hasTrashBinAndPlanter: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Evening Beacon Stop',
            values: { colorway: 'school_yellow', accentColor: '#FF9E2C', widthSpan: 3.10, hasTimetableKiosk: true, hasTrashBinAndPlanter: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Garden Bench Stop',
            values: { colorway: 'campus_navy', accentColor: '#00E5FF', widthSpan: 3.40, hasTimetableKiosk: false, hasTrashBinAndPlanter: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['school_bus_sign_post', 'campus_crosswalk_beacon', 'school_bicycle_rack', 'campus_notice_board'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['school_yellow', 'campus_navy', 'meadow_green'], 'school_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 2.50, 3.80, 3.10);
    const hasTimetableKiosk = options.hasTimetableKiosk !== undefined ? Boolean(options.hasTimetableKiosk) : true;
    const hasTrashBinAndPlanter = options.hasTrashBinAndPlanter !== undefined ? Boolean(options.hasTrashBinAndPlanter) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTimetableKiosk, hasTrashBinAndPlanter, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        school_yellow: {
            primary: '#F2B729', frame: '#2E3B4E', roof: '#34445B',
            wood: '#A67243', concrete: '#B8BDC4', curb: '#E8A824',
            bag: '#D94848', foliage: '#54A848', glow: '#FF9E2C', lamp: '#FFE6A8'
        },
        campus_navy: {
            primary: '#2F6FD6', frame: '#2A313D', roof: '#223A63',
            wood: '#B4824E', concrete: '#BFC4CB', curb: '#F2BE32',
            bag: '#E89B2D', foliage: '#4C9B52', glow: '#FFAE38', lamp: '#FFF0C4'
        },
        meadow_green: {
            primary: '#3B8C5A', frame: '#323B38', roof: '#2A5940',
            wood: '#9C6B3F', concrete: '#C2C4BD', curb: '#E8B22C',
            bag: '#D95B43', foliage: '#5FB34B', glow: '#FFB838', lamp: '#FFE8B0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.school_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shelterW = widthSpan * S;
    const frameHalfW = shelterW * 0.5;
    const benchW = hasTimetableKiosk ? Math.max(1.28 * S, shelterW - 1.18 * S) : Math.max(1.50 * S, shelterW - 0.56 * S);
    const benchX = hasTimetableKiosk ? -0.34 * S : 0;

    const L = strictLayout({
        S,
        plinthW: (widthSpan + 1.18) * S,
        plinthH: 0.085 * S,
        plinthD: 1.88 * S,
        shelterW,
        frameHalfW,
        shelterH: 2.28 * S,
        rearZ: -0.58 * S,
        frontPostZ: 0.36 * S,
        postSize: 0.095 * S,
        roofW: shelterW + 0.42 * S,
        roofD: 1.68 * S,
        roofBaseY: 2.26 * S,
        roofTopY: 2.52 * S,
        seatTopY: 0.46 * S,
        benchW,
        benchX,
        benchZ: -0.18 * S,
        signPoleX: -frameHalfW - 0.34 * S,
        signPoleZ: 0.42 * S,
        signPoleH: 2.68 * S,
        kioskX: frameHalfW - 0.34 * S,
        kioskZ: 0.04 * S,
        kioskW: 0.62 * S,
        kioskH: 1.72 * S,
        kioskD: 0.16 * S,
        binX: frameHalfW + 0.32 * S,
        binZ: 0.30 * S,
        planterX: -frameHalfW - 0.32 * S,
        planterZ: -0.34 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matConcrete = makeMat('mat_stop_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02 });
    const matCurb = makeMat('mat_stop_curb', 'primary_surface', { color: pal.curb, roughness: 0.56, metalness: 0.04, microKind: 'rubber' });
    const matPrimary = makeMat('mat_stop_primary', 'primary_surface', { color: pal.primary, roughness: 0.40, metalness: 0.18, hdrMetalness: 0.42 });
    const matFrame = makeMat('mat_stop_frame', 'secondary_trim', { color: pal.frame, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.68 });
    const matRoof = makeMat('mat_stop_roof', 'secondary_trim', { color: pal.roof, roughness: 0.48, metalness: 0.24, hdrMetalness: 0.55 });
    const matSteel = makeMat('mat_stop_steel', 'metal_hardware', { color: '#C0CAD4', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matWood = makeMat('mat_stop_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matGlass = makeMat('mat_stop_glass', 'glass_clear', {
        color: '#A8DDF5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matBag = makeMat('mat_stop_backpack', 'cloth_accent', { color: pal.bag, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matFoliage = makeMat('mat_stop_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.84, metalness: 0.02 });
    const matSoil = makeMat('mat_stop_soil', 'stone_mineral', { color: '#5A4230', roughness: 0.92, metalness: 0.0 });
    const matBeacon = makeMat('mat_stop_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matCeilingLamp = makeMat('mat_stop_lamp', 'emissive_core', {
        color: pal.lamp, roughness: 0.16, metalness: 0.04,
        emissive: pal.lamp, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: pal.lamp, dayEmissiveIntensity: 0.18, nightEmissive: pal.lamp, nightEmissiveIntensity: 1.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.school_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stop_primary) matByName.mat_stop_primary.color.set(p.primary);
        if (matByName.mat_stop_frame) matByName.mat_stop_frame.color.set(p.frame);
        if (matByName.mat_stop_roof) matByName.mat_stop_roof.color.set(p.roof);
        if (matByName.mat_stop_wood) matByName.mat_stop_wood.color.set(p.wood);
        if (matByName.mat_stop_curb) matByName.mat_stop_curb.color.set(p.curb);
        if (matByName.mat_stop_backpack) matByName.mat_stop_backpack.color.set(p.bag);
        if (matByName.mat_stop_foliage) matByName.mat_stop_foliage.color.set(p.foliage);
        if (matByName.mat_stop_beacon) {
            matByName.mat_stop_beacon.color.set(g);
            setDayEmissive(matByName.mat_stop_beacon, g, 0.28);
            setNightEmissive(matByName.mat_stop_beacon, g, 1.65);
        }
        if (matByName.mat_stop_lamp) {
            matByName.mat_stop_lamp.color.set(p.lamp);
            setDayEmissive(matByName.mat_stop_lamp, p.lamp, 0.18);
            setNightEmissive(matByName.mat_stop_lamp, p.lamp, 1.35);
        }
    });

    // 1. Sidewalk Plinth, Safety Curb & Tactile Boarding Strip
    const plinth = markNamedPart(makeMesh('stop_sidewalk_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.025 * S, 2, L.smooth), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const frontCurb = makeMesh('stop_front_curb_strip', makeRoundedBox(L.plinthW - 0.10 * S, 0.032 * S, 0.11 * S, 0.010 * S, 2, 2.5), matCurb);
    frontCurb.position.set(0, L.plinthH + 0.006 * S, L.plinthD * 0.5 - 0.09 * S);
    animGroup.add(frontCurb);

    const tactileCount = Math.max(5, Math.round(widthSpan * 2.1));
    const tactileSpan = L.shelterW - 0.24 * S;
    const tactileGeo = makeRoundedBox(0.24 * S, 0.014 * S, 0.14 * S, 0.005 * S, 1, 2.5);
    for (let i = 0; i < tactileCount; i++) {
        const u = tactileCount > 1 ? i / (tactileCount - 1) : 0.5;
        const tx = -tactileSpan * 0.5 + u * tactileSpan;
        const tile = makeMesh(`stop_tactile_tile_${i + 1}`, tactileGeo, matCurb);
        tile.position.set(tx, L.plinthH + 0.005 * S, L.plinthD * 0.5 - 0.25 * S);
        animGroup.add(tile);
    }
    tactileGeo.dispose();

    // 2. Shelter Structural Posts, Flanges, Headers & Diagonal Canopy Braces
    const postH = L.shelterH;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize, postH, L.postSize, 0.018 * S, 2, 2.5));
    const flangeGeo = makeRoundedBox(L.postSize + 0.07 * S, 0.042 * S, L.postSize + 0.07 * S, 0.012 * S, 2, 2.5);
    const postCoords = [
        ['rear_l', -L.frameHalfW, L.rearZ],
        ['rear_c', 0, L.rearZ],
        ['rear_r', L.frameHalfW, L.rearZ],
        ['front_l', -L.frameHalfW, L.frontPostZ],
        ['front_r', L.frameHalfW, L.frontPostZ]
    ];
    for (const [tag, px, pz] of postCoords) {
        const post = markNamedPart(makeMesh(`stop_post_${tag}`, postGeo, matFrame));
        post.position.set(px, L.plinthH - 0.015 * S + postH * 0.5, pz);
        const flange = makeMesh(`stop_post_flange_${tag}`, flangeGeo, matSteel);
        flange.position.set(px, L.plinthH + 0.016 * S, pz);
        animGroup.add(post, flange);
    }
    postGeo.dispose();
    flangeGeo.dispose();

    const rearTopBeam = makeMesh('stop_rear_top_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.shelterW - L.postSize * 0.4, 0.08 * S, 0.075 * S, 0.014 * S, 2, 2.5)), matFrame);
    rearTopBeam.position.set(0, L.plinthH + postH - 0.09 * S, L.rearZ);
    const rearMidBeam = makeMesh('stop_rear_mid_beam', makeRoundedBox(L.shelterW - L.postSize * 0.4, 0.06 * S, 0.068 * S, 0.012 * S, 1, 2.5), matPrimary);
    rearMidBeam.position.set(0, L.plinthH + 0.62 * S, L.rearZ);
    animGroup.add(rearTopBeam, rearMidBeam);

    const sideBeamLen = Math.abs(L.frontPostZ - L.rearZ) - L.postSize * 0.4;
    const sideBeamZ = (L.frontPostZ + L.rearZ) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const sTop = makeMesh(`stop_side_top_beam_${tag}`, makeRoundedBox(0.075 * S, 0.08 * S, sideBeamLen, 0.014 * S, 2, 2.5), matFrame);
        sTop.position.set(sgn * L.frameHalfW, L.plinthH + postH - 0.09 * S, sideBeamZ);
        animGroup.add(sTop);
        makeStrutBetween(
            `stop_canopy_brace_${tag}`,
            [sgn * L.frameHalfW, L.plinthH + postH - 0.44 * S, L.frontPostZ],
            [sgn * L.frameHalfW, L.roofBaseY + 0.05 * S, L.frontPostZ + 0.36 * S],
            0.022 * S, matSteel, { parent: animGroup, embed: 0.02 * S }
        );
    }

    // 3. Glazed Back Windbreak & Wainscoting (Detailed Front + Rear Louvers)
    const bayW = L.frameHalfW - L.postSize * 1.15;
    const kickH = 0.54 * S;
    const glassH = 1.44 * S;
    const glassY = L.plinthH + 0.62 * S + glassH * 0.5 + 0.04 * S;
    const kickGeo = makeRecessedPanel(bayW, kickH, 0.052 * S, 0.045 * S, 0.022 * S, 0.008 * S);
    const rearLouverGeo = makeRoundedBox(bayW - 0.14 * S, 0.036 * S, 0.024 * S, 0.006 * S, 1, 2.5);
    const backGlassGeo = makeRoundedBox(bayW - 0.04 * S, glassH, 0.018 * S, 0.004 * S, 1, 2.6);
    const clampGeo = makeRoundedBox(0.065 * S, 0.045 * S, 0.042 * S, 0.008 * S, 1, 2.5);

    for (const [bi, bx] of [[1, -L.frameHalfW * 0.5], [2, L.frameHalfW * 0.5]]) {
        const kick = makeMesh(`stop_rear_kick_${bi}`, kickGeo, matFrame);
        kick.position.set(bx, L.plinthH + 0.05 * S + kickH * 0.5, L.rearZ);
        animGroup.add(kick);
        for (let lv = 0; lv < 3; lv++) {
            const louv = makeMesh(`stop_rear_louver_${bi}_${lv + 1}`, rearLouverGeo, matPrimary);
            louv.position.set(bx, L.plinthH + 0.18 * S + lv * 0.12 * S, L.rearZ - 0.032 * S);
            louv.rotation.x = 0.25;
            animGroup.add(louv);
        }
        const pane = makeMesh(`stop_rear_glass_${bi}`, backGlassGeo, matGlass, false);
        pane.position.set(bx, glassY, L.rearZ);
        animGroup.add(pane);
        for (const cx of [-bayW * 0.44, bayW * 0.44]) {
            for (const cy of [-glassH * 0.34, glassH * 0.34]) {
                const cl = makeMesh(`stop_glass_clamp_${bi}_${cx > 0 ? 'r' : 'l'}_${cy > 0 ? 't' : 'b'}`, clampGeo, matSteel);
                cl.position.set(bx + cx, glassY + cy, L.rearZ);
                animGroup.add(cl);
            }
        }
    }
    kickGeo.dispose();
    rearLouverGeo.dispose();
    backGlassGeo.dispose();
    clampGeo.dispose();

    // Left Side Glazed Windbreak Panel
    const sidePaneLen = Math.abs(L.frontPostZ - L.rearZ) - L.postSize * 1.15;
    const sideKick = makeMesh('stop_left_kick', makeRecessedPanel(0.052 * S, kickH, sidePaneLen, 0.045 * S, 0.022 * S, 0.008 * S, { upAxis: '-x' }), matFrame);
    sideKick.position.set(-L.frameHalfW, L.plinthH + 0.05 * S + kickH * 0.5, sideBeamZ);
    const sideGlass = makeMesh('stop_left_glass', makeRoundedBox(0.018 * S, glassH, sidePaneLen - 0.04 * S, 0.004 * S, 1, 2.6), matGlass, false);
    sideGlass.position.set(-L.frameHalfW, glassY, sideBeamZ);
    const sideMidBar = makeMesh('stop_left_mid_bar', makeRoundedBox(0.068 * S, 0.06 * S, sidePaneLen + 0.04 * S, 0.012 * S, 1, 2.5), matPrimary);
    sideMidBar.position.set(-L.frameHalfW, L.plinthH + 0.62 * S, sideBeamZ);
    animGroup.add(sideKick, sideGlass, sideMidBar);

    // Rear Conduit & Junction Box (Back 3/4 Engineering Detail)
    const jBox = makeMesh('stop_rear_junction_box', makeRoundedBox(0.18 * S, 0.24 * S, 0.10 * S, 0.018 * S, 2, 2.5), matSteel);
    jBox.position.set(0, L.plinthH + 1.48 * S, L.rearZ - 0.085 * S);
    animGroup.add(jBox);
    makeStrutBetween('stop_rear_conduit_up', [0, L.plinthH + 1.58 * S, L.rearZ - 0.065 * S], [0, L.roofBaseY + 0.04 * S, L.rearZ - 0.065 * S], 0.016 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('stop_rear_conduit_dn', [0, L.plinthH + 1.38 * S, L.rearZ - 0.065 * S], [0, L.plinthH, L.rearZ - 0.065 * S], 0.016 * S, matSteel, { parent: animGroup, embed: 0.02 * S });

    // 4. Sculpted Curved-Visor Canopy Roof, Standing Seams, Solar Panel & Under-Canopy LED Bar
    const roofZBack = L.rearZ - 0.24 * S;
    const roofZFront = L.frontPostZ + 0.50 * S;
    const roofProfilePts = [
        [roofZBack, 0.0],
        [roofZFront - 0.14 * S, 0.07 * S],
        [roofZFront, 0.11 * S],
        [roofZFront, 0.21 * S],
        [roofZFront - 0.16 * S, 0.24 * S],
        [roofZBack + 0.12 * S, 0.16 * S],
        [roofZBack, 0.12 * S]
    ];
    const roofGeo = makeBeveledExtrude(roofProfilePts, L.roofW, 0.024 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 });
    const roofMesh = markNamedPart(makeMesh('stop_canopy_roof', roofGeo, matRoof));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const fasciaFront = makeMesh('stop_roof_front_fascia', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.05 * S, 0.115 * S, 0.055 * S, 0.018 * S, 2, 2.5)), matPrimary);
    fasciaFront.position.set(0, L.roofBaseY + 0.165 * S, roofZFront + 0.018 * S);
    animGroup.add(fasciaFront);

    const fasciaDecalMat = makeCanvasDecal('mat_stop_fascia_header', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2736';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F7C631';
        ctx2d.fillRect(0, 0, w, 14);
        ctx2d.fillRect(0, h - 14, w, 14);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SCHOOL BUS STOP', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.10, transparent: false });
    mountSurfaceDecal('stop_fascia_sign', fasciaFront, fasciaDecalMat, [Math.min(1.85 * S, L.roofW * 0.52), 0.088 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    const ribGeo = makeRoundedBox(0.055 * S, 0.045 * S, L.roofD - 0.22 * S, 0.012 * S, 1, 2.5);
    for (const rx of [-L.roofW * 0.32, 0, L.roofW * 0.32]) {
        const rib = makeMesh(`stop_roof_rib_${rx < 0 ? 'l' : rx > 0 ? 'r' : 'c'}`, ribGeo, matPrimary);
        rib.position.set(rx, L.roofBaseY + 0.205 * S, (roofZBack + roofZFront) * 0.5);
        rib.rotation.x = -0.055;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const solarPanel = markNamedPart(makeMesh('stop_roof_solar_panel', makeRecessedPanel(1.08 * S, 0.055 * S, 0.62 * S, 0.045 * S, 0.022 * S, 0.010 * S, { upAxis: '+y' }), matSteel));
    solarPanel.position.set(0.35 * S, L.roofBaseY + 0.235 * S, (roofZBack + roofZFront) * 0.5 - 0.06 * S);
    solarPanel.rotation.x = -0.055;
    animGroup.add(solarPanel);

    const solarCellMat = makeCanvasDecal('mat_stop_solar_cells', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#183052';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#6EA6D8';
        ctx2d.lineWidth = 4;
        for (let c = 1; c < 6; c++) {
            const x = (c / 6) * w;
            ctx2d.beginPath(); ctx2d.moveTo(x, 0); ctx2d.lineTo(x, h); ctx2d.stroke();
        }
        for (let r = 1; r < 3; r++) {
            const y = (r / 3) * h;
            ctx2d.beginPath(); ctx2d.moveTo(0, y); ctx2d.lineTo(w, y); ctx2d.stroke();
        }
    }, { width: 512, height: 256, roughness: 0.14, metalness: 0.35, transparent: false });
    mountSurfaceDecal('stop_solar_grid_decal', solarPanel, solarCellMat, [0.96 * S, 0.50 * S], { face: '+y', insideRecess: true, surfaceOffset: 0.004 * S, parent: animGroup });

    const lampHousing = makeMesh('stop_ceiling_lamp_housing', makeRoundedBox(L.shelterW * 0.56, 0.042 * S, 0.15 * S, 0.012 * S, 2, 2.5), matSteel);
    lampHousing.position.set(0, L.roofBaseY + 0.035 * S, 0.02 * S);
    const lampDiffuser = markNamedPart(makeMesh('stop_ceiling_lamp_glow', makeRoundedBox(L.shelterW * 0.50, 0.026 * S, 0.10 * S, 0.008 * S, 1, 2.6), matCeilingLamp, false));
    lampDiffuser.position.set(0, L.roofBaseY + 0.012 * S, 0.02 * S);
    animGroup.add(lampHousing, lampDiffuser);

    // 5. Ergonomic Slatted Campus Bench + Cozy Forgotten School Backpack
    const benchGroup = makeGroup('stop_bench_group');
    animGroup.add(benchGroup);

    const benchLegH = L.seatTopY - L.plinthH - 0.04 * S;
    const legOffX = L.benchW * 0.38;
    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, benchLegH, 0.42 * S, 0.016 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const lx = L.benchX + sgn * legOffX;
        const bLeg = markNamedPart(makeMesh(`stop_bench_leg_${tag}`, legGeo, matFrame));
        bLeg.position.set(lx, L.plinthH - 0.01 * S + benchLegH * 0.5, L.benchZ);
        const arm = makeMesh(`stop_bench_armrest_${tag}`, makeRoundedBox(0.055 * S, 0.16 * S, 0.36 * S, 0.016 * S, 2, 2.5), matFrame);
        arm.position.set(lx, L.seatTopY + 0.09 * S, L.benchZ - 0.02 * S);
        benchGroup.add(bLeg, arm);
        makeStrutBetween(
            `stop_bench_back_post_${tag}`,
            [lx, L.seatTopY - 0.03 * S, L.benchZ - 0.18 * S],
            [lx, L.seatTopY + 0.42 * S, L.benchZ - 0.26 * S],
            0.024 * S, matFrame, { parent: benchGroup, embed: 0.02 * S }
        );
    }
    legGeo.dispose();

    const benchStretcher = makeMesh('stop_bench_stretcher', makeRoundedBox(L.benchW - 0.10 * S, 0.048 * S, 0.055 * S, 0.010 * S, 1, 2.5), matFrame);
    benchStretcher.position.set(L.benchX, L.seatTopY - 0.055 * S, L.benchZ);
    benchGroup.add(benchStretcher);

    const seatSlatGeo = makeRoundedBox(L.benchW, 0.038 * S, 0.095 * S, 0.012 * S, 2, 2.4);
    for (let si = 0; si < 4; si++) {
        const sz = L.benchZ - 0.15 * S + si * 0.105 * S;
        const slat = makeMesh(`stop_bench_seat_slat_${si + 1}`, seatSlatGeo, matWood);
        slat.position.set(L.benchX, L.seatTopY - 0.019 * S, sz);
        benchGroup.add(slat);
    }
    seatSlatGeo.dispose();

    const backSlatGeo = makeRoundedBox(L.benchW, 0.088 * S, 0.034 * S, 0.010 * S, 2, 2.4);
    for (let bi = 0; bi < 3; bi++) {
        const by = L.seatTopY + 0.15 * S + bi * 0.115 * S;
        const bz = L.benchZ - 0.21 * S - bi * 0.020 * S;
        const bSlat = makeMesh(`stop_bench_back_slat_${bi + 1}`, backSlatGeo, matWood);
        bSlat.position.set(L.benchX, by, bz);
        bSlat.rotation.x = -0.18;
        benchGroup.add(bSlat);
    }
    backSlatGeo.dispose();

    // Cute Vinyl School Backpack resting on left side of bench (Hero Asymmetric Storytelling)
    const bagX = L.benchX - L.benchW * 0.28;
    const bagY = L.seatTopY + 0.165 * S;
    const bagZ = L.benchZ - 0.04 * S;
    const bagBody = markNamedPart(makeMesh('stop_school_backpack', makeRoundedBox(0.26 * S, 0.34 * S, 0.16 * S, 0.055 * S, 2, 2.25, 0.90), matBag));
    bagBody.position.set(bagX, bagY, bagZ);
    bagBody.rotation.set(-0.14, 0.16, 0.04);
    const bagPocket = makeMesh('stop_backpack_pocket', makeRoundedBox(0.20 * S, 0.15 * S, 0.06 * S, 0.025 * S, 2, 2.3), matPrimary);
    bagPocket.position.set(bagX + 0.012 * S, bagY - 0.055 * S, bagZ + 0.095 * S);
    bagPocket.rotation.set(-0.14, 0.16, 0.04);
    const bagHandle = makeMesh('stop_backpack_handle', makeRoundedBox(0.09 * S, 0.045 * S, 0.03 * S, 0.012 * S, 1, 2.4), matFrame);
    bagHandle.position.set(bagX - 0.008 * S, bagY + 0.18 * S, bagZ - 0.02 * S);
    bagHandle.rotation.set(-0.14, 0.16, 0.04);
    benchGroup.add(bagBody, bagPocket, bagHandle);

    // 6. Hero Asymmetric School Bus Stop Sign Pole + Amber Beacon
    const poleCollarGeo = makeLatheProfile([
        [0, 0], [0.125 * S, 0], [0.125 * S, 0.05 * S], [0.095 * S, 0.11 * S],
        [0.068 * S, 0.16 * S], [0.044 * S, 0.20 * S], [0, 0.20 * S]
    ], 12);
    const poleCollar = makeMesh('stop_sign_pole_collar', poleCollarGeo, matFrame);
    poleCollar.position.set(L.signPoleX, L.plinthH - 0.01 * S, L.signPoleZ);
    poleCollarGeo.dispose();

    const poleShaftGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.038 * S, L.signPoleH], [0, L.signPoleH]
    ], 12);
    const poleShaft = markNamedPart(makeMesh('stop_sign_pole', poleShaftGeo, matSteel));
    poleShaft.position.set(L.signPoleX, L.plinthH + 0.04 * S, L.signPoleZ);
    poleShaftGeo.dispose();
    animGroup.add(poleCollar, poleShaft);

    const signY = L.plinthH + L.signPoleH - 0.44 * S;
    const signBoard = markNamedPart(makeMesh('stop_bus_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.54 * S, 0.044 * S, 0.045 * S, 2, 2.45)), matPrimary));
    signBoard.position.set(L.signPoleX, signY, L.signPoleZ + 0.045 * S);
    const signBackBracket = makeMesh('stop_sign_back_bracket', makeRoundedBox(0.14 * S, 0.22 * S, 0.065 * S, 0.014 * S, 1, 2.5), matFrame);
    signBackBracket.position.set(L.signPoleX, signY, L.signPoleZ + 0.005 * S);
    animGroup.add(signBoard, signBackBracket);

    const busSignMat = makeCanvasDecal('mat_stop_bus_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F7C631';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E242E';
        ctx2d.lineWidth = 22;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        // Stylized front-view school bus icon
        ctx2d.fillStyle = '#1E242E';
        ctx2d.beginPath();
        ctx2d.roundRect(128, 92, 256, 210, 32);
        ctx2d.fill();
        ctx2d.fillStyle = '#F7C631';
        ctx2d.fillRect(156, 134, 200, 88);
        ctx2d.beginPath(); ctx2d.arc(174, 260, 18, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.beginPath(); ctx2d.arc(338, 260, 18, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(148, 302, 42, 34);
        ctx2d.fillRect(322, 302, 42, 34);
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BUS STOP', w * 0.5, 412, w - 88);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.08, transparent: false });
    mountSurfaceDecal('stop_bus_sign_face', signBoard, busSignMat, [0.46 * S, 0.46 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    const routePlaque = makeMesh('stop_route_plaque', makeRoundedBox(0.46 * S, 0.17 * S, 0.036 * S, 0.018 * S, 2, 2.5), matFrame);
    routePlaque.position.set(L.signPoleX, signY - 0.41 * S, L.signPoleZ + 0.042 * S);
    animGroup.add(routePlaque);

    const routePlaqueMat = makeCanvasDecal('mat_stop_route_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#243248';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ROUTE 12', w * 0.5, h * 0.36, w - 36);
        ctx2d.fillStyle = '#F7C631';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('CAMPUS LOOP', w * 0.5, h * 0.74, w - 36);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.08, transparent: false });
    mountSurfaceDecal('stop_route_plaque_face', routePlaque, routePlaqueMat, [0.40 * S, 0.13 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    // Amber School-Zone Beacon on Pole Top
    const beaconBaseY = L.plinthH + L.signPoleH + 0.03 * S;
    const beaconCap = makeMesh('stop_beacon_base', makeRoundedBox(0.14 * S, 0.075 * S, 0.14 * S, 0.025 * S, 2, 2.5), matFrame);
    beaconCap.position.set(L.signPoleX, beaconBaseY + 0.035 * S, L.signPoleZ);
    const beaconDomeGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.066 * S, 0.055 * S], [0.048 * S, 0.105 * S], [0.018 * S, 0.125 * S], [0, 0.13 * S]
    ], 14);
    const beaconDome = markNamedPart(makeMesh('stop_school_beacon_dome', beaconDomeGeo, matBeacon, false));
    beaconDome.position.set(L.signPoleX, beaconBaseY + 0.068 * S, L.signPoleZ);
    beaconDomeGeo.dispose();
    animGroup.add(beaconCap, beaconDome);

    // 7. Structure Knob 1: Illuminated Timetable & Campus Route Kiosk
    if (hasTimetableKiosk) {
        const kioskBody = markNamedPart(makeMesh('stop_timetable_kiosk', makeRecessedPanel(L.kioskW, L.kioskH, L.kioskD, 0.055 * S, 0.045 * S, 0.016 * S), matFrame));
        kioskBody.position.set(L.kioskX, L.plinthH + 0.24 * S + L.kioskH * 0.5, L.kioskZ);
        animGroup.add(kioskBody);

        const kioskStand = makeMesh('stop_kiosk_pedestal', makeRoundedBox(L.kioskW * 0.64, 0.28 * S, L.kioskD * 0.78, 0.02 * S, 2, 2.5), matSteel);
        kioskStand.position.set(L.kioskX, L.plinthH - 0.01 * S + 0.14 * S, L.kioskZ);
        const kioskRearDoor = makeMesh('stop_kiosk_rear_panel', makeRoundedBox(L.kioskW - 0.10 * S, L.kioskH - 0.18 * S, 0.022 * S, 0.010 * S, 1, 2.5), matSteel);
        kioskRearDoor.position.set(L.kioskX, L.plinthH + 0.24 * S + L.kioskH * 0.5, L.kioskZ - L.kioskD * 0.5 - 0.008 * S);
        animGroup.add(kioskStand, kioskRearDoor);

        makeStrutBetween('stop_kiosk_tie_top', [L.kioskX + L.kioskW * 0.45, L.plinthH + 1.72 * S, L.kioskZ], [L.frameHalfW, L.plinthH + 1.72 * S, L.kioskZ], 0.022 * S, matSteel, { parent: animGroup, embed: 0.02 * S });

        const timetableMat = makeCanvasDecal('mat_stop_timetable_display', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F7FAFC';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#243B64';
            ctx2d.fillRect(0, 0, w, 92);
            ctx2d.fillStyle = '#F7C631';
            ctx2d.font = 'bold 40px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('BUS SCHEDULE', w * 0.5, 48, w - 32);
            // Route map graphic
            ctx2d.strokeStyle = '#E04F4F';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.moveTo(46, 175); ctx2d.lineTo(140, 145); ctx2d.lineTo(260, 185); ctx2d.lineTo(340, 145); ctx2d.stroke();
            ctx2d.strokeStyle = '#2F6FD6';
            ctx2d.beginPath(); ctx2d.moveTo(46, 235); ctx2d.lineTo(165, 220); ctx2d.lineTo(255, 185); ctx2d.lineTo(340, 235); ctx2d.stroke();
            for (const [dx, dy] of [[46, 175], [140, 145], [260, 185], [340, 145], [165, 220], [340, 235]]) {
                ctx2d.fillStyle = '#FFFFFF'; ctx2d.beginPath(); ctx2d.arc(dx, dy, 10, 0, Math.PI * 2); ctx2d.fill();
                ctx2d.strokeStyle = '#1E2736'; ctx2d.lineWidth = 4; ctx2d.stroke();
            }
            // Times table
            ctx2d.fillStyle = '#1E2736';
            ctx2d.font = 'bold 28px monospace';
            ctx2d.textAlign = 'left';
            const rows = ['07:20  NORTH GATE', '07:45  SCIENCE HALL', '15:15  LIBRARY SQ', '16:00  SPORTS FIELD'];
            rows.forEach((txt, idx) => {
                const ry = 310 + idx * 46;
                ctx2d.fillStyle = idx % 2 === 0 ? '#E8EEF5' : '#FFFFFF';
                ctx2d.fillRect(24, ry - 20, w - 48, 38);
                ctx2d.fillStyle = '#1E2736';
                ctx2d.fillText(txt, 38, ry, w - 76);
            });
        }, {
            width: 384, height: 512, roughness: 0.22, metalness: 0.04, transparent: false,
            emissive: '#FFF6E0', emissiveIntensity: nightMode ? 0.85 : 0.08,
            dayEmissive: '#FFF6E0', dayEmissiveIntensity: 0.08, nightEmissive: '#FFF6E0', nightEmissiveIntensity: 0.85
        });
        mountSurfaceDecal('stop_timetable_screen', kioskBody, timetableMat, [L.kioskW - 0.14 * S, L.kioskH - 0.16 * S], { face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup });

        const kioskGlass = makeMesh('stop_kiosk_glass', makeRoundedBox(L.kioskW - 0.11 * S, L.kioskH - 0.13 * S, 0.014 * S, 0.004 * S, 1, 2.6), matGlass, false);
        kioskGlass.position.set(L.kioskX, L.plinthH + 0.24 * S + L.kioskH * 0.5, L.kioskZ + L.kioskD * 0.5 - 0.012 * S);
        animGroup.add(kioskGlass);
    }

    // 8. Structure Knob 2: Campus Trash Bin & Vinyl Puff-Shrub Planter Box
    if (hasTrashBinAndPlanter) {
        const binBodyGeo = makeLatheProfile([
            [0, 0], [0.165 * S, 0], [0.185 * S, 0.62 * S], [0.175 * S, 0.66 * S], [0, 0.66 * S]
        ], 14);
        const binBody = markNamedPart(makeMesh('stop_campus_trash_bin', binBodyGeo, matFrame));
        binBody.position.set(L.binX, L.plinthH - 0.01 * S, L.binZ);
        binBodyGeo.dispose();

        const binHoodGeo = makeLatheProfile([
            [0, 0], [0.195 * S, 0], [0.19 * S, 0.08 * S], [0.15 * S, 0.19 * S], [0.06 * S, 0.24 * S], [0, 0.25 * S]
        ], 14);
        const binHood = makeMesh('stop_trash_bin_hood', binHoodGeo, matPrimary);
        binHood.position.set(L.binX, L.plinthH + 0.64 * S, L.binZ);
        binHoodGeo.dispose();

        const binSlot = makeMesh('stop_trash_bin_slot', makeRoundedBox(0.18 * S, 0.095 * S, 0.06 * S, 0.018 * S, 1, 2.5), matSteel);
        binSlot.position.set(L.binX, L.plinthH + 0.72 * S, L.binZ + 0.145 * S);
        animGroup.add(binBody, binHood, binSlot);

        // Planter Box on Left-Rear Plinth Wing
        const planterW = 0.42 * S;
        const planterH = 0.38 * S;
        const planterD = 0.64 * S;
        const planterBox = markNamedPart(makeMesh('stop_campus_planter', makeRecessedPanel(planterW, planterH, planterD, 0.045 * S, 0.14 * S, 0.016 * S, { upAxis: '+y' }), matWood));
        planterBox.position.set(L.planterX, L.plinthH - 0.01 * S + planterH * 0.5, L.planterZ);
        const soilBed = makeMesh('stop_planter_soil', makeRoundedBox(planterW - 0.095 * S, 0.06 * S, planterD - 0.095 * S, 0.015 * S, 1, 2.5), matSoil);
        soilBed.position.set(L.planterX, L.plinthH + planterH - 0.08 * S, L.planterZ);
        animGroup.add(planterBox, soilBed);

        const bushSpecs = [
            [1, 0, 0.14 * S, -0.14 * S, 0.18 * S],
            [2, 0.02 * S, 0.18 * S, 0.02 * S, 0.21 * S],
            [3, -0.02 * S, 0.13 * S, 0.16 * S, 0.16 * S]
        ];
        for (const [si, dx, dy, dz, rBush] of bushSpecs) {
            const bGeo = makeSmoothBlob(rBush, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: 1.05, scaleY: 0.88, scaleZ: 1.08, seed: si * 19 });
            const bush = makeMesh(`stop_planter_shrub_${si}`, bGeo, matFoliage);
            bush.position.set(L.planterX + dx, L.plinthH + planterH + dy - 0.04 * S, L.planterZ + dz);
            animGroup.add(bush);
            bGeo.dispose();
        }
    }

    // 9. Sockets & Analytical Colliders
    addSocket('seat_point_1', animGroup, [L.benchX - L.benchW * 0.22, L.seatTopY, L.benchZ + 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [L.benchX + L.benchW * 0.22, L.seatTopY, L.benchZ + 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.roofTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_stop_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_stop_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(benchGroup, { name: 'col_stop_bench', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(poleShaft, { name: 'col_stop_sign_pole', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}