// Asset: post_apoc_bus_wreck | Pack: post_apocalyptic | OpenPoly3D V1.0 Recipe
// Diorama centerpiece: listing rusted transit bus wreck on cracked asphalt plinth with survivor camp & overgrowth knobs.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'post_apoc_bus_wreck',
    name: 'Post-Apocalyptic Bus Wreck',
    pack: 'post_apocalyptic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'cover_barricade', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['post_apocalyptic', 'bus', 'wreck', 'ruin', 'wasteland', 'barricade', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rusted_school', options: ['rusted_school', 'transit_teal', 'wasteland_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wreckLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.4, max: 7.4, step: 0.5 },
        hasBarricadeAndCamp: { type: 'boolean', group: 'structure', default: true },
        overgrowthLevel: { type: 'select', group: 'structure', default: 'medium', options: ['none', 'medium', 'heavy'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Rusted School Outpost',
            values: { colorway: 'rusted_school', accentColor: '', wreckLength: 6.4, hasBarricadeAndCamp: true, overgrowthLevel: 'medium', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stripped Hull Shell',
            values: { colorway: 'wasteland_olive', accentColor: '', wreckLength: 5.4, hasBarricadeAndCamp: false, overgrowthLevel: 'none', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Overgrown Fortress Bus',
            values: { colorway: 'rusted_school', accentColor: '', wreckLength: 7.4, hasBarricadeAndCamp: true, overgrowthLevel: 'heavy', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Salvage Camp',
            values: { colorway: 'transit_teal', accentColor: '#FF9E2C', wreckLength: 6.9, hasBarricadeAndCamp: true, overgrowthLevel: 'medium', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Reclaimed Transit Hulk',
            values: { colorway: 'transit_teal', accentColor: '#00E5FF', wreckLength: 5.9, hasBarricadeAndCamp: false, overgrowthLevel: 'heavy', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['post_apoc_scrap_watchtower', 'post_apoc_fuel_barrel_pile', 'post_apoc_highway_overpass_ruin', 'post_apoc_barricade_checkpoint'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, placeOnPlinth, inferWorldTerrainRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rusted_school', 'transit_teal', 'wasteland_olive'], 'rusted_school');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wreckLength = clamp(options.wreckLength, 5.4, 7.4, 6.4);
    const hasBarricadeAndCamp = options.hasBarricadeAndCamp !== undefined ? Boolean(options.hasBarricadeAndCamp) : true;
    const overgrowthLevel = pick(options.overgrowthLevel, ['none', 'medium', 'heavy'], 'medium');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wreckLength, hasBarricadeAndCamp, overgrowthLevel, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rusted_school: {
            body: '#C98A2E', stripe: '#3A322C', rust: '#7C4328',
            tarp: '#4C6B53', foliage: '#4F7A42', glow: '#FF9E2C'
        },
        transit_teal: {
            body: '#3C757A', stripe: '#D6CFC0', rust: '#78412B',
            tarp: '#8E4934', foliage: '#527F48', glow: '#FFAD42'
        },
        wasteland_olive: {
            body: '#5D6644', stripe: '#B8A882', rust: '#6F3C26',
            tarp: '#7A5B3C', foliage: '#627A3E', glow: '#FF8C2A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rusted_school;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 4.15 * S,
        plinthH: 0.24 * S,
        plinthD: (wreckLength + 1.85) * S,
        busW: 2.28 * S,
        busL: wreckLength * S,
        lowerH: 0.92 * S,
        upperH: 1.06 * S,
        roofH: 0.22 * S,
        hoodW: 1.56 * S,
        hoodH: 0.78 * S,
        hoodL: 0.86 * S,
        rWheel: 0.44 * S,
        tireW: 0.28 * S,
        rRim: 0.24 * S,
        rHeadlight: 0.12 * S,
        rBarrel: 0.27 * S,
        barrelH: 0.78 * S,
        axleFrontZ: (wreckLength * 0.30) * S,
        axleRearZ: -(wreckLength * 0.29) * S,
        busBaseY: 0.56 * S,
        listRollRad: -0.075,
        listPitchRad: 0.025
    });

    const matAsphalt = makeMat('mat_wreck_asphalt', 'stone_mineral', {
        color: '#343940', roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matCurb = makeMat('mat_wreck_curb', 'stone_mineral', {
        color: '#6E737A', roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matPaint = makeMat('mat_wreck_body', 'primary_surface', {
        color: pal.body, roughness: 0.62, metalness: 0.14,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matRust = makeMat('mat_wreck_rust', 'secondary_trim', {
        color: pal.rust, roughness: 0.80, metalness: 0.24,
        microKind: 'metal', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_wreck_steel', 'metal_hardware', {
        color: '#49515C', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86
    });
    const matRubber = makeMat('mat_wreck_rubber', 'secondary_trim', {
        color: '#25282D', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matDarkInt = makeMat('mat_wreck_interior', 'secondary_trim', {
        color: '#23262C', roughness: 0.86, metalness: 0.04
    });
    const matWood = makeMat('mat_wreck_wood', 'wood_natural', {
        color: '#7E5A38', roughness: 0.76, metalness: 0.02, weathering: 'subtle'
    });
    const matTarp = makeMat('mat_wreck_tarp', 'cloth_accent', {
        color: pal.tarp, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFoliage = makeMat('mat_wreck_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.80, metalness: 0.02
    });
    const matGlass = makeMat('mat_wreck_glass', 'glass_clear', {
        color: '#7AA6B5', roughness: 0.14, metalness: 0.14,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGlow = makeMat('mat_wreck_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailRed = makeMat('mat_wreck_tail', 'emissive_core', {
        color: '#A83232', roughness: 0.20, metalness: 0.08,
        emissive: '#FF3B30', emissiveIntensity: nightMode ? 0.85 : 0.08,
        dayEmissive: '#FF3B30', dayEmissiveIntensity: 0.08,
        nightEmissive: '#FF3B30', nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rusted_school;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wreck_body) matByName.mat_wreck_body.color.set(p.body);
        if (matByName.mat_wreck_rust) matByName.mat_wreck_rust.color.set(p.rust);
        if (matByName.mat_wreck_tarp) matByName.mat_wreck_tarp.color.set(p.tarp);
        if (matByName.mat_wreck_foliage) matByName.mat_wreck_foliage.color.set(p.foliage);
        if (matByName.mat_wreck_glow) {
            matByName.mat_wreck_glow.color.set(g);
            setDayEmissive(matByName.mat_wreck_glow, g, 0.24);
            setNightEmissive(matByName.mat_wreck_glow, g, 1.55);
        }
        if (matByName.mat_wreck_tail) {
            setDayEmissive(matByName.mat_wreck_tail, '#FF3B30', 0.08);
            setNightEmissive(matByName.mat_wreck_tail, '#FF3B30', 0.85);
        }
    });

    // ---- 1. Cracked Asphalt Diorama Plinth & Sidewalk Curb ----
    const plinth = markNamedPart(makeMesh(
        'wreck_asphalt_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45),
        matAsphalt
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const curb = markNamedPart(makeMesh(
        'wreck_sidewalk_curb',
        makeRoundedBox(0.62 * S, 0.16 * S, L.plinthD - 0.36 * S, 0.04 * S, 2, 2.5),
        matCurb
    ));
    curb.position.set(-L.plinthW * 0.5 + 0.36 * S, L.plinthH + 0.06 * S, 0);
    animGroup.add(curb);

    const berm = makeMesh(
        'wreck_rubble_berm',
        makeSmoothBlob(0.75 * S, { wSeg: 12, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.36, scaleZ: 1.9, seed: 17 }),
        matCurb
    );
    berm.position.set(-0.52 * S, L.plinthH + 0.04 * S, L.axleFrontZ * 0.72);
    animGroup.add(berm);

    // ---- 2. Listing Wrecked Bus Hull Group ----
    const busGroup = makeGroup('bus_wreck_hull_group');
    busGroup.position.set(0.10 * S, L.plinthH + L.busBaseY, -0.08 * S);
    busGroup.rotation.set(L.listPitchRad, 0.04, L.listRollRad);
    animGroup.add(busGroup);

    const chassisRail = markNamedPart(makeMesh(
        'bus_chassis_frame',
        makeRoundedBox(L.busW * 0.74, 0.24 * S, L.busL * 0.96, 0.04 * S, 1, 2.5),
        matSteel
    ));
    chassisRail.position.set(0, -0.06 * S, 0);
    busGroup.add(chassisRail);

    const lowerBody = markNamedPart(makeMesh(
        'bus_lower_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.busW, L.lowerH, L.busL, 0.11 * S, 2, 2.4)),
        matPaint
    ));
    lowerBody.position.set(0, L.lowerH * 0.5, 0);
    busGroup.add(lowerBody);

    const rustSkirt = makeMesh(
        'bus_rust_skirt',
        makeRoundedBox(L.busW + 0.05 * S, 0.28 * S, L.busL + 0.04 * S, 0.06 * S, 2, 2.5),
        matRust
    );
    rustSkirt.position.set(0, 0.16 * S, 0);
    busGroup.add(rustSkirt);

    const upperCabinY = L.lowerH - 0.04 * S;
    const upperCabin = markNamedPart(makeMesh(
        'bus_upper_cabin',
        bakeConvexEdgeHighlight(makeRoundedBox(L.busW * 0.96, L.upperH, L.busL * 0.95, 0.12 * S, 2, 2.4, 0.94)),
        matPaint
    ));
    upperCabin.position.set(0, upperCabinY + L.upperH * 0.5, -0.06 * S);
    busGroup.add(upperCabin);

    const roofY = upperCabinY + L.upperH - 0.04 * S;
    const roofCap = markNamedPart(makeMesh(
        'bus_roof_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.busW * 0.93, L.roofH, L.busL * 0.97, 0.10 * S, 2, 2.35, 0.88)),
        matRust
    ));
    roofCap.position.set(0, roofY + L.roofH * 0.5, -0.04 * S);
    busGroup.add(roofCap);

    // Front Nose Hood & Recessed Radiator Grille
    const hoodZ = L.busL * 0.5 + L.hoodL * 0.36;
    const hoodMesh = markNamedPart(makeMesh(
        'bus_front_hood',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, L.hoodH, L.hoodL, 0.10 * S, 2, 2.35, 0.90)),
        matPaint
    ));
    hoodMesh.position.set(0, L.hoodH * 0.5 + 0.04 * S, hoodZ);
    busGroup.add(hoodMesh);

    const grilleFrame = markNamedPart(makeMesh(
        'bus_radiator_grille',
        makeRecessedPanel(L.hoodW * 0.72, L.hoodH * 0.58, 0.16 * S, 0.07 * S, 0.10 * S, 0.02 * S),
        matSteel
    ));
    grilleFrame.position.set(0, L.hoodH * 0.48 + 0.04 * S, hoodZ + L.hoodL * 0.5 - 0.02 * S);
    busGroup.add(grilleFrame);

    const slatGeo = makeRoundedBox(L.hoodW * 0.56, 0.036 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    for (let si = 0; si < 3; si++) {
        const slat = makeMesh(`bus_grille_slat_${si + 1}`, slatGeo, matRust);
        slat.position.set(0, L.hoodH * 0.34 + si * 0.12 * S, hoodZ + L.hoodL * 0.5 + 0.03 * S);
        busGroup.add(slat);
    }
    slatGeo.dispose();

    // Front & Rear Heavy Steel Bumpers (slightly dented/canted)
    const frontBumper = markNamedPart(makeMesh(
        'bus_front_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.busW * 0.96, 0.24 * S, 0.26 * S, 0.04 * S, 2, 2.5)),
        matSteel
    ));
    frontBumper.position.set(0.03 * S, 0.12 * S, hoodZ + L.hoodL * 0.5 + 0.12 * S);
    frontBumper.rotation.set(0.03, -0.05, 0.04);
    busGroup.add(frontBumper);

    const rearBumper = markNamedPart(makeMesh(
        'bus_rear_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.busW * 0.94, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)),
        matSteel
    ));
    rearBumper.position.set(-0.02 * S, 0.14 * S, -L.busL * 0.5 - 0.08 * S);
    rearBumper.rotation.z = -0.035;
    busGroup.add(rearBumper);

    // Headlights (left working/flickering, right broken/dark) & Rear Taillights
    const hlBezelGeo = makeLatheProfile([
        [0, 0], [L.rHeadlight * 1.18, 0], [L.rHeadlight * 1.18, 0.12 * S],
        [L.rHeadlight * 0.95, 0.14 * S], [0, 0.14 * S]
    ], 12);
    hlBezelGeo.rotateX(Math.PI * 0.5);
    const hlLensGeo = new THREE.SphereGeometry(L.rHeadlight * 0.82, 10, 8);
    for (const sgn of [-1, 1]) {
        const hlX = sgn * (L.hoodW * 0.5 + 0.14 * S);
        const hlZ = L.busL * 0.5 + 0.04 * S;
        const bezel = makeMesh(`bus_headlight_bezel_${sgn > 0 ? 'l' : 'r'}`, hlBezelGeo, matSteel);
        bezel.position.set(hlX, 0.44 * S, hlZ);
        const lens = makeMesh(
            `bus_headlight_lens_${sgn > 0 ? 'l' : 'r'}`,
            hlLensGeo,
            sgn > 0 ? matGlow : matDarkInt,
            false
        );
        lens.position.set(hlX, 0.44 * S, hlZ + 0.12 * S);
        lens.scale.set(1, 1, 0.45);
        busGroup.add(bezel, lens);

        const tail = makeMesh(`bus_taillight_${sgn > 0 ? 'l' : 'r'}`, hlLensGeo, matTailRed, false);
        tail.position.set(sgn * (L.busW * 0.36), 0.50 * S, -L.busL * 0.5 - 0.02 * S);
        tail.scale.set(1.1, 0.85, 0.45);
        busGroup.add(tail);
    }
    hlBezelGeo.dispose();
    hlLensGeo.dispose();

    // ---- 3. Recessed Windows, Windshield, Rear Exit Door & Entry Door ----
    const sideWinCount = 4;
    const winSpanZ = L.busL * 0.72;
    const winW = (winSpanZ / sideWinCount) * 0.82;
    const winH = L.upperH * 0.66;
    const sideWinGeoL = makeRecessedPanel(0.16 * S, winH, winW, 0.06 * S, 0.11 * S, 0.018 * S, { upAxis: '+x' });
    const sideWinGeoR = makeRecessedPanel(0.16 * S, winH, winW, 0.06 * S, 0.11 * S, 0.018 * S, { upAxis: '-x' });
    const sideBackGeo = makeRoundedBox(0.04 * S, winH * 0.82, winW * 0.84, 0.01 * S, 1, 2.5);
    const sideGlassGeo = makeRoundedBox(0.03 * S, winH * 0.78, winW * 0.80, 0.01 * S, 1, 2.5);
    const plankGeo = makeRoundedBox(0.05 * S, 0.14 * S, winW * 1.12, 0.012 * S, 1, 2.5);

    const winCenterY = upperCabinY + L.upperH * 0.52;
    const cabinHalfX = L.busW * 0.47;

    for (let i = 0; i < sideWinCount; i++) {
        const wz = -L.busL * 0.36 + (i + 0.5) * (winSpanZ / sideWinCount);
        for (const sgn of [-1, 1]) {
            if (sgn > 0 && i === sideWinCount - 1) continue; // Front-left reserved for entry door
            const tag = `${sgn > 0 ? 'l' : 'r'}_${i + 1}`;
            const wf = makeMesh(`bus_window_frame_${tag}`, sgn > 0 ? sideWinGeoL : sideWinGeoR, matSteel);
            wf.position.set(sgn * (cabinHalfX + 0.01 * S), winCenterY, wz);
            const wb = makeMesh(`bus_window_back_${tag}`, sideBackGeo, matDarkInt, false);
            wb.position.set(sgn * (cabinHalfX - 0.03 * S), winCenterY, wz);
            busGroup.add(wf, wb);

            if ((i + (sgn > 0 ? 1 : 0)) % 2 === 0) {
                const wg = makeMesh(`bus_window_glass_${tag}`, sideGlassGeo, matGlass, false);
                wg.position.set(sgn * (cabinHalfX + 0.02 * S), winCenterY, wz);
                busGroup.add(wg);
            } else {
                const plank = makeMesh(`bus_window_board_${tag}`, plankGeo, matWood);
                plank.position.set(sgn * (cabinHalfX + 0.07 * S), winCenterY + (rand() - 0.5) * 0.14 * S, wz);
                plank.rotation.x = (rand() - 0.5) * 0.18;
                busGroup.add(plank);
            }
        }
    }
    sideWinGeoL.dispose();
    sideWinGeoR.dispose();
    sideBackGeo.dispose();
    sideGlassGeo.dispose();
    plankGeo.dispose();

    // Front-Left Side Entry Doorway Alcove & Crooked Open Door Leaf
    const entryDoorZ = L.busL * 0.31;
    const entryFrame = markNamedPart(makeMesh(
        'bus_entry_doorway',
        makeRecessedPanel(0.22 * S, L.lowerH + L.upperH * 0.72, 0.84 * S, 0.08 * S, 0.16 * S, 0.02 * S, { upAxis: '+x' }),
        matDarkInt
    ));
    entryFrame.position.set(cabinHalfX + 0.01 * S, (L.lowerH + L.upperH * 0.72) * 0.5 + 0.08 * S, entryDoorZ);
    busGroup.add(entryFrame);

    const entryLeaf = markNamedPart(makeMesh(
        'bus_entry_door_leaf',
        makeRoundedBox(0.08 * S, L.lowerH + L.upperH * 0.62, 0.44 * S, 0.02 * S, 1, 2.5),
        matPaint
    ));
    entryLeaf.position.set(cabinHalfX + 0.24 * S, (L.lowerH + L.upperH * 0.62) * 0.5 + 0.10 * S, entryDoorZ + 0.46 * S);
    entryLeaf.rotation.set(0.04, 0.72, -0.05);
    busGroup.add(entryLeaf);

    // Front Windshield & Bent Wiper
    const frontWsFrame = markNamedPart(makeMesh(
        'bus_windshield_frame',
        makeRecessedPanel(L.busW * 0.80, winH * 0.96, 0.18 * S, 0.07 * S, 0.11 * S, 0.02 * S, { upAxis: '+z' }),
        matSteel
    ));
    frontWsFrame.position.set(0, winCenterY, L.busL * 0.44 + 0.02 * S);
    const frontWsBack = makeMesh(
        'bus_windshield_backing',
        makeRoundedBox(L.busW * 0.68, winH * 0.78, 0.04 * S, 0.01 * S, 1, 2.5),
        matDarkInt,
        false
    );
    frontWsBack.position.set(0, winCenterY, L.busL * 0.44 - 0.02 * S);
    const frontWsGlass = makeMesh(
        'bus_windshield_glass',
        makeRoundedBox(L.busW * 0.36, winH * 0.74, 0.03 * S, 0.01 * S, 1, 2.5),
        matGlass,
        false
    );
    frontWsGlass.position.set(L.busW * 0.15, winCenterY, L.busL * 0.44 + 0.03 * S);
    busGroup.add(frontWsFrame, frontWsBack, frontWsGlass);

    makeStrutBetween(
        'bus_bent_wiper',
        [-0.28 * S, winCenterY - winH * 0.42, L.busL * 0.44 + 0.10 * S],
        [0.14 * S, winCenterY + winH * 0.14, L.busL * 0.44 + 0.12 * S],
        0.018 * S,
        matSteel,
        { parent: busGroup, embed: 0.02 * S }
    );

    // Rear Emergency Exit Door & Rear Service Ladder (Back-3/4 Polish)
    const rearDoor = markNamedPart(makeMesh(
        'bus_rear_emergency_door',
        makeRecessedPanel(0.96 * S, L.lowerH + L.upperH * 0.68, 0.18 * S, 0.08 * S, 0.12 * S, 0.02 * S, { upAxis: '-z' }),
        matRust
    ));
    rearDoor.position.set(-0.18 * S, (L.lowerH + L.upperH * 0.68) * 0.5 + 0.14 * S, -L.busL * 0.49 - 0.02 * S);
    busGroup.add(rearDoor);

    const rearWinGlass = makeMesh(
        'bus_rear_door_glass',
        makeRoundedBox(0.68 * S, 0.56 * S, 0.03 * S, 0.01 * S, 1, 2.5),
        matGlass,
        false
    );
    rearWinGlass.position.set(-0.18 * S, winCenterY + 0.04 * S, -L.busL * 0.49 - 0.05 * S);
    busGroup.add(rearWinGlass);

    const ladZ = -L.busL * 0.50 - 0.12 * S;
    for (const lx of [0.52 * S, 0.86 * S]) {
        makeStrutBetween(
            `bus_rear_ladder_rail_${lx > 0.7 * S ? 'l' : 'r'}`,
            [lx, 0.34 * S, ladZ],
            [lx, roofY + L.roofH * 0.72, ladZ + 0.08 * S],
            0.024 * S,
            matSteel,
            { parent: busGroup, embed: 0.03 * S }
        );
    }
    for (let r = 0; r < 4; r++) {
        const ry = 0.58 * S + r * 0.44 * S;
        makeStrutBetween(
            `bus_rear_ladder_rung_${r + 1}`,
            [0.52 * S, ry, ladZ + r * 0.016 * S],
            [0.86 * S, ry, ladZ + r * 0.016 * S],
            0.018 * S,
            matSteel,
            { parent: busGroup, embed: 0.02 * S }
        );
    }

    // Exhaust Pipe Under Rear-Left
    const exhaustGeo = makeTaperedTube([
        [0.45 * S, 0.02 * S, -L.busL * 0.34],
        [0.58 * S, -0.08 * S, -L.busL * 0.46],
        [0.64 * S, -0.10 * S, -L.busL * 0.54]
    ], [0.055 * S, 0.05 * S, 0.048 * S], 10, 8);
    busGroup.add(makeMesh('bus_exhaust_pipe', exhaustGeo, matRust));
    exhaustGeo.dispose();

    // ---- 4. Roof Details (AC Unit, Ajar Escape Hatch, Top-Down Interest) ----
    const acUnit = markNamedPart(makeMesh(
        'bus_roof_ac_unit',
        bakeConvexEdgeHighlight(makeRoundedBox(1.26 * S, 0.30 * S, 1.48 * S, 0.06 * S, 2, 2.4)),
        matSteel
    ));
    acUnit.position.set(0, roofY + L.roofH + 0.11 * S, -L.busL * 0.16);
    busGroup.add(acUnit);

    const roofHatch = makeMesh(
        'bus_roof_escape_hatch',
        makeRoundedBox(0.76 * S, 0.10 * S, 0.76 * S, 0.03 * S, 1, 2.5),
        matPaint
    );
    roofHatch.position.set(0.08 * S, roofY + L.roofH + 0.08 * S, L.busL * 0.22);
    roofHatch.rotation.set(-0.22, 0.08, 0.06);
    busGroup.add(roofHatch);

    // ---- 5. Wheels & Axles (3 Mounted + 1 Detached Front-Right Wheel on Plinth) ----
    const tireGeo = makeLatheProfile([
        [0, -L.tireW * 0.5],
        [L.rWheel * 0.82, -L.tireW * 0.5],
        [L.rWheel, -L.tireW * 0.36],
        [L.rWheel, L.tireW * 0.36],
        [L.rWheel * 0.82, L.tireW * 0.5],
        [0, L.tireW * 0.5]
    ], 16);
    tireGeo.rotateZ(Math.PI * 0.5);

    const rimGeo = makeLatheProfile([
        [0, -L.tireW * 0.54],
        [L.rRim, -L.tireW * 0.54],
        [L.rRim * 1.06, 0],
        [L.rRim, L.tireW * 0.54],
        [0, L.tireW * 0.54]
    ], 12);
    rimGeo.rotateZ(Math.PI * 0.5);

    const wheelX = L.busW * 0.44;
    const wheelY = -0.10 * S;
    for (const [tag, wx, wz] of [
        ['fl', wheelX, L.axleFrontZ],
        ['rl', wheelX, L.axleRearZ],
        ['rr', -wheelX, L.axleRearZ]
    ]) {
        const tire = makeMesh(`bus_tire_${tag}`, tireGeo, matRubber);
        tire.position.set(wx, wheelY, wz);
        const rim = makeMesh(`bus_rim_${tag}`, rimGeo, matSteel);
        rim.position.set(wx, wheelY, wz);
        busGroup.add(tire, rim);
    }

    makeStrutBetween('bus_front_axle', [wheelX, wheelY, L.axleFrontZ], [-wheelX * 0.85, wheelY, L.axleFrontZ], 0.075 * S, matSteel, { parent: busGroup, embed: 0.04 * S });
    makeStrutBetween('bus_rear_axle', [wheelX, wheelY, L.axleRearZ], [-wheelX, wheelY, L.axleRearZ], 0.08 * S, matSteel, { parent: busGroup, embed: 0.04 * S });

    // Detached Front-Right Wheel resting flat/leaning on the plinth inside bounds
    const looseTire = markNamedPart(makeMesh('bus_detached_tire_fr', tireGeo, matRubber));
    looseTire.position.set(-L.plinthW * 0.34, L.plinthH + L.tireW * 0.46, L.axleFrontZ + 0.58 * S);
    looseTire.rotation.set(0.18, 0.42, Math.PI * 0.46);
    const looseRim = makeMesh('bus_detached_rim_fr', rimGeo, matRust);
    looseRim.position.copy(looseTire.position);
    looseRim.rotation.copy(looseTire.rotation);
    animGroup.add(looseTire, looseRim);

    tireGeo.dispose();
    rimGeo.dispose();

    // ---- 6. 512px Canvas Decals (Route Sign, Side Transit Stripes, Rear Exit) ----
    const matRouteDecal = makeCanvasDecal('mat_bus_route_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2026';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#525964';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 52px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('47  OUTPOST', w * 0.5, h * 0.52, w - 48);
    }, {
        width: 512, height: 128, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('bus_route_marquee', upperCabin, matRouteDecal, [1.34 * S, 0.28 * S], {
        face: '+z', offsetUV: [0, L.upperH * 0.34], surfaceOffset: 0.014 * S, parent: busGroup
    });

    const matSideDecal = makeCanvasDecal('mat_bus_side_stripe', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(0, h * 0.36, w, h * 0.28);
        ctx2d.fillStyle = '#E8DFCC';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('METRO  47', w * 0.5, h * 0.50, w - 64);
    }, { width: 512, height: 160, roughness: 0.72, metalness: 0.06 });
    mountSurfaceDecal('bus_side_stripe_l', lowerBody, matSideDecal, [L.busL * 0.62, 0.42 * S], {
        face: '+x', offsetUV: [-0.25 * S, 0.08 * S], surfaceOffset: 0.012 * S, parent: busGroup
    });
    mountSurfaceDecal('bus_side_stripe_r', lowerBody, matSideDecal, [L.busL * 0.68, 0.42 * S], {
        face: '-x', offsetUV: [0, 0.08 * S], surfaceOffset: 0.012 * S, parent: busGroup
    });

    const matExitDecal = makeCanvasDecal('mat_bus_rear_exit', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B221E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2E5C9';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('EMERGENCY EXIT', w * 0.5, h * 0.52, w - 44);
    }, { width: 512, height: 128, transparent: false, roughness: 0.68, metalness: 0.08 });
    mountSurfaceDecal('bus_rear_exit_sign', rearDoor, matExitDecal, [0.78 * S, 0.20 * S], {
        face: '-z', offsetUV: [0, 0.62 * S], surfaceOffset: 0.012 * S, parent: busGroup
    });

    // ---- 7. Survivor Barricade, Roof Awning & Salvage Camp (Structure Knob) ----
    if (hasBarricadeAndCamp) {
        const canopyY = roofY + L.roofH + 0.92 * S;
        const canopyZ = L.busL * 0.14;
        const roofTarp = markNamedPart(makeMesh(
            'camp_roof_awning',
            makeRoundedBox(L.busW * 0.88, 0.08 * S, L.busL * 0.42, 0.025 * S, 2, 2.4),
            matTarp
        ));
        roofTarp.position.set(0.06 * S, canopyY, canopyZ);
        roofTarp.rotation.set(0.06, 0, -0.10);
        busGroup.add(roofTarp);

        for (const [pi, px, pz] of [
            [1, L.busW * 0.36, canopyZ + L.busL * 0.17],
            [2, -L.busW * 0.34, canopyZ + L.busL * 0.17],
            [3, L.busW * 0.36, canopyZ - L.busL * 0.17],
            [4, -L.busW * 0.34, canopyZ - L.busL * 0.17]
        ]) {
            makeStrutBetween(
                `camp_awning_pole_${pi}`,
                [px, roofY + L.roofH * 0.65, pz],
                [px + 0.04 * S, canopyY, pz],
                0.032 * S,
                matSteel,
                { parent: busGroup, embed: 0.04 * S }
            );
        }

        const roofCrate = markNamedPart(makeMesh(
            'camp_roof_crate',
            makeRoundedBox(0.68 * S, 0.46 * S, 0.56 * S, 0.04 * S, 1, 2.5),
            matWood
        ));
        roofCrate.position.set(-0.34 * S, roofY + L.roofH + 0.21 * S, canopyZ + 0.16 * S);
        roofCrate.rotation.y = 0.22;
        busGroup.add(roofCrate);

        const whipGeo = makeTaperedTube([
            [-L.busW * 0.38, roofY + L.roofH * 0.8, -L.busL * 0.34],
            [-L.busW * 0.42, roofY + L.roofH + 0.85 * S, -L.busL * 0.38],
            [-L.busW * 0.50, roofY + L.roofH + 1.55 * S, -L.busL * 0.44]
        ], [0.024 * S, 0.016 * S, 0.008 * S], 10, 6);
        busGroup.add(makeMesh('camp_radio_antenna', whipGeo, matSteel));
        whipGeo.dispose();

        // Flanking Corrugated Barricade Plate & Twin-Chain Hanging Outpost Sign
        const barPlate = markNamedPart(makeMesh(
            'camp_barricade_shield',
            makeRoundedBox(0.10 * S, 0.94 * S, 1.52 * S, 0.025 * S, 1, 2.5),
            matRust
        ));
        barPlate.position.set(L.plinthW * 0.39, L.plinthH + 0.44 * S, -L.busL * 0.12);
        barPlate.rotation.set(0.02, -0.14, 0.12);
        animGroup.add(barPlate);

        makeStrutBetween(
            'camp_sign_bracket',
            [cabinHalfX - 0.04 * S, roofY - 0.08 * S, L.busL * 0.10],
            [cabinHalfX + 0.74 * S, roofY - 0.08 * S, L.busL * 0.10],
            0.026 * S,
            matSteel,
            { parent: busGroup, embed: 0.03 * S }
        );
        const campSign = markNamedPart(makeMesh(
            'camp_hanging_sign',
            makeRoundedBox(0.56 * S, 0.36 * S, 0.08 * S, 0.02 * S, 1, 2.5),
            matWood
        ));
        campSign.position.set(cabinHalfX + 0.42 * S, roofY - 0.46 * S, L.busL * 0.10);
        busGroup.add(campSign);
        for (const dx of [-0.16 * S, 0.16 * S]) {
            makeStrutBetween(
                `camp_sign_chain_${dx > 0 ? 'o' : 'i'}`,
                [cabinHalfX + 0.42 * S + dx, roofY - 0.08 * S, L.busL * 0.10],
                [cabinHalfX + 0.42 * S + dx, roofY - 0.28 * S, L.busL * 0.10],
                0.011 * S,
                matSteel,
                { parent: busGroup, embed: 0.015 * S }
            );
        }

        // Fire Barrel & Sandbag Berm Clamped on Plinth
        const barrelGeo = makeLatheProfile([
            [0, 0], [L.rBarrel, 0], [L.rBarrel * 1.04, L.barrelH * 0.34],
            [L.rBarrel, L.barrelH * 0.66], [L.rBarrel * 1.03, L.barrelH], [0, L.barrelH]
        ], 14);
        const fireBarrel = markNamedPart(makeMesh('camp_fire_barrel', barrelGeo, matRust));
        placeOnPlinth(fireBarrel, plinth, { xRatio: 0.74, zRatio: 0.62, margin: 0.20 * S, embed: 0.02 * S });
        animGroup.add(fireBarrel);
        barrelGeo.dispose();

        const embers = makeMesh(
            'camp_barrel_embers',
            makeSmoothBlob(L.rBarrel * 0.72, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 31 }),
            matGlow,
            false
        );
        embers.position.set(fireBarrel.position.x, fireBarrel.position.y + L.barrelH - 0.03 * S, fireBarrel.position.z);
        animGroup.add(embers);

        const bagGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.55, scaleY: 0.54, scaleZ: 0.92, seed: 23 });
        for (const [bi, xr, zr, rotY] of [
            [1, 0.72, 0.34, 0.18],
            [2, 0.76, 0.14, -0.12],
            [3, 0.74, 0.24, 0.08]
        ]) {
            const bag = makeMesh(`camp_sandbag_${bi}`, bagGeo, matTarp);
            placeOnPlinth(bag, plinth, { xRatio: xr, zRatio: zr, margin: 0.16 * S, embed: 0.02 * S });
            if (bi === 3) bag.position.y += 0.18 * S;
            bag.rotation.y = rotY;
            animGroup.add(bag);
        }
        bagGeo.dispose();
    }

    // ---- 8. Wasteland Overgrowth & Asphalt Rubble (Structure Knob) ----
    if (overgrowthLevel !== 'none') {
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.26 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.05, seed: 41 })));
        const bushGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.2, scaleY: 0.78, scaleZ: 1.15, seed: 53 });

        const baseClusters = [
            [-0.76, 0.72], [0.68, -0.74], [-0.74, -0.58], [0.76, -0.44]
        ];
        if (overgrowthLevel === 'heavy') {
            baseClusters.push([-0.72, 0.12], [0.72, 0.80], [-0.28, -0.82]);
        }
        for (const [ci, [xr, zr]] of baseClusters.entries()) {
            const foliage = makeMesh(`overgrowth_bush_${ci + 1}`, bushGeo, matFoliage);
            placeOnPlinth(foliage, plinth, { xRatio: xr, zRatio: zr, margin: 0.20 * S, embed: 0.04 * S });
            animGroup.add(foliage);
            if (ci % 2 === 0) {
                const rock = makeMesh(`overgrowth_rubble_${ci + 1}`, rockGeo, matCurb);
                placeOnPlinth(rock, plinth, { xRatio: xr * 0.88, zRatio: zr * 0.92, margin: 0.22 * S, embed: 0.03 * S });
                animGroup.add(rock);
            }
        }

        const vinePts = [
            [-L.busW * 0.48, 0.02 * S, -L.busL * 0.36],
            [-L.busW * 0.50, L.lowerH * 0.85, -L.busL * 0.30],
            [-L.busW * 0.47, roofY + 0.08 * S, -L.busL * 0.22],
            [-L.busW * 0.24, roofY + L.roofH + 0.06 * S, -L.busL * 0.12]
        ];
        const vineGeo = makeTaperedTube(vinePts, [0.065 * S, 0.052 * S, 0.040 * S, 0.022 * S], 14, 7);
        busGroup.add(makeMesh('overgrowth_climbing_vine', vineGeo, matFoliage));
        vineGeo.dispose();

        if (overgrowthLevel === 'heavy') {
            const roofMoss = makeMesh('overgrowth_roof_bush', bushGeo, matFoliage);
            roofMoss.position.set(-L.busW * 0.26, roofY + L.roofH + 0.14 * S, -L.busL * 0.28);
            roofMoss.scale.set(1.35, 0.72, 1.45);
            busGroup.add(roofMoss);
        }

        rockGeo.dispose();
        bushGeo.dispose();
    }

    // ---- 9. Mandatory Building Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [L.busW * 0.56, L.plinthH, L.busL * 0.26], [0, Math.PI * 0.5, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, L.plinthH + L.busBaseY + roofY + L.roofH + 0.22 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('interior_socket', animGroup, [0.10 * S, L.plinthH + L.busBaseY + 0.45 * S, 0], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(plinth, { name: 'col_wreck_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(busGroup, { name: 'col_wreck_bus_hull', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}