// Asset: shipyard_drydock_gantry | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Height: ~27.4m
// Goliath shipyard drydock gantry crane straddling a recessed concrete drydock basin.

export const meta = {
    id: 'shipyard_drydock_gantry',
    name: 'Shipyard Drydock Gantry',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 15.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'industrial_gantry', 'night_beacon'],
    sceneTags: ['shipyard', 'drydock', 'gantry', 'crane', 'port', 'maritime', 'industrial', 'landmark'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'maritime_orange', options: ['maritime_orange', 'harbor_yellow', 'naval_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.15, step: 0.05 },
        hasServiceTower: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Maritime Orange Goliath', values: { colorway: 'maritime_orange', accentColor: '', spanRatio: 1.0, hasServiceTower: true, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Harbor Yard', values: { colorway: 'harbor_yellow', accentColor: '', spanRatio: 0.88, hasServiceTower: false, hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Super-Panamax Drydock', values: { colorway: 'maritime_orange', accentColor: '', spanRatio: 1.15, hasServiceTower: true, hasFloodlights: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Shift Operations', values: { colorway: 'naval_slate', accentColor: '#00E5FF', spanRatio: 1.05, hasServiceTower: true, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Naval Portal', values: { colorway: 'naval_slate', accentColor: '#FF9E2C', spanRatio: 1.0, hasServiceTower: false, hasFloodlights: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['drydock_caisson_gate', 'harbor_container_ship_hull', 'quay_bollard_power_station', 'port_control_lighthouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['maritime_orange', 'harbor_yellow', 'naval_slate'], 'maritime_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spanRatio = clamp(options.spanRatio, 0.88, 1.15, 1.0);
    const hasServiceTower = options.hasServiceTower !== undefined ? Boolean(options.hasServiceTower) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spanRatio, hasServiceTower, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        maritime_orange: { primary: '#D95B26', secondary: '#EAE4D8', steel: '#3A414A', concrete: '#878E99', darkConc: '#525964', wood: '#8A5C36', glow: '#FF9E2C' },
        harbor_yellow: { primary: '#DF9F24', secondary: '#F2EFE9', steel: '#323842', concrete: '#8E949C', darkConc: '#4E5560', wood: '#7E5432', glow: '#FF5A36' },
        naval_slate: { primary: '#44586E', secondary: '#D9E0E8', steel: '#2C323B', concrete: '#7D848F', darkConc: '#444B56', wood: '#6E4A2D', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.maritime_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const span = 21.6 * S * spanRatio;
    const pierX = span * 0.5;
    const quayW = 4.4 * S;
    const quayH = 1.65 * S;
    const quayD = 12.8 * S;
    const dockFloorH = 0.52 * S;
    const railTopY = quayH + 0.30 * S;
    const bogieH = 1.38 * S;
    const legBaseY = railTopY + bogieH - 0.12 * S;
    const girderBotY = 19.6 * S;
    const girderH = 3.2 * S;
    const girderD = 3.2 * S;
    const girderW = span + 7.8 * S;
    const girderTopY = girderBotY + girderH;
    const winchH = 2.15 * S;
    const mastH = 2.65 * S;

    const L = strictLayout({
        S, spanRatio, hasServiceTower, hasFloodlights,
        span, pierX, quayW, quayH, quayD, dockFloorH,
        railTopY, bogieH, legBaseY,
        girderBotY, girderH, girderD, girderW, girderTopY,
        winchH, mastH,
        trolleyW: 3.4 * S, trolleyH: 1.35 * S, trolleyD: 4.1 * S,
        trolleyTravel: span * 0.32,
        hoistDrop: 6.4 * S,
        rWheel: 0.42 * S,
        rBeacon: 0.28 * S
    });

    const matPrimary = makeMat('mat_gantry_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.42, metalness: 0.28, hdrMetalness: 0.48,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matSecondary = makeMat('mat_gantry_secondary', 'secondary_trim', {
        color: pal.secondary, roughness: 0.46, metalness: 0.18, hdrMetalness: 0.36,
        microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_gantry_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'metal'
    });
    const matBrightSteel = makeMat('mat_gantry_bright_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matConcrete = makeMat('mat_dock_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03, microKind: 'stone'
    });
    const matDarkConc = makeMat('mat_dock_dark_conc', 'stone_mineral', {
        color: pal.darkConc, roughness: 0.90, metalness: 0.04, microKind: 'stone'
    });
    const matWood = makeMat('mat_dock_timber', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matGlass = makeMat('mat_cab_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.56, depthWrite: false
    });
    const matGlow = makeMat('mat_gantry_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.maritime_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gantry_primary) matByName.mat_gantry_primary.color.set(p.primary);
        if (matByName.mat_gantry_secondary) matByName.mat_gantry_secondary.color.set(p.secondary);
        if (matByName.mat_gantry_steel) matByName.mat_gantry_steel.color.set(p.steel);
        if (matByName.mat_gantry_beacon) {
            matByName.mat_gantry_beacon.color.set(g);
            setDayEmissive(matByName.mat_gantry_beacon, g, 0.35);
            setNightEmissive(matByName.mat_gantry_beacon, g, 1.65);
        }
    });

    // ---- 1. Drydock Basin Floor, Keel Blocks & Twin Concrete Quay Plinths ----
    const basinW = L.span - L.quayW + 0.40 * S;
    const dockFloor = markNamedPart(makeMesh('dock_basin_floor', makeRoundedBox(basinW, L.dockFloorH, L.quayD - 0.36 * S, 0.08 * S, 1, 2.5), matDarkConc));
    dockFloor.position.set(0, L.dockFloorH * 0.5, 0);
    animGroup.add(dockFloor);

    const keelBaseGeo = makeRoundedBox(1.85 * S, 0.42 * S, 0.88 * S, 0.05 * S, 1, 2.5);
    const keelCapGeo = makeRoundedBox(1.62 * S, 0.28 * S, 0.72 * S, 0.04 * S, 1, 2.5);
    for (let ki = -2; ki <= 2; ki++) {
        const kz = ki * 2.15 * S;
        const kBase = makeMesh(`dock_keel_base_${ki + 3}`, keelBaseGeo, matConcrete);
        kBase.position.set(0, L.dockFloorH + 0.18 * S, kz);
        const kCap = makeMesh(`dock_keel_timber_${ki + 3}`, keelCapGeo, matWood);
        kCap.position.set(0, L.dockFloorH + 0.50 * S, kz);
        animGroup.add(kBase, kCap);
    }
    keelBaseGeo.dispose(); keelCapGeo.dispose();

    const quayPlinths = {};
    const railGeo = makeRoundedBox(0.24 * S, 0.24 * S, L.quayD - 0.60 * S, 0.03 * S, 1, 2.6);
    const bumperGeo = makeRoundedBox(0.46 * S, 0.52 * S, 0.42 * S, 0.05 * S, 1, 2.5);
    const quayStepGeo = makeRoundedBox(0.65 * S, 0.55 * S, L.quayD - 0.50 * S, 0.06 * S, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pierX;

        const plinth = markNamedPart(makeMesh(`quay_plinth_${tag}`, makeRoundedBox(L.quayW, L.quayH, L.quayD, 0.12 * S, 2, 2.5), matConcrete));
        plinth.position.set(px, L.quayH * 0.5, 0);
        animGroup.add(plinth);
        quayPlinths[tag] = plinth;

        const coping = makeMesh(`quay_coping_${tag}`, makeRoundedBox(L.quayW + 0.24 * S, 0.24 * S, L.quayD + 0.24 * S, 0.06 * S, 1, 2.5), matDarkConc);
        coping.position.set(px, L.quayH - 0.08 * S, 0);
        animGroup.add(coping);

        const altarStep = makeMesh(`dock_altar_step_${tag}`, quayStepGeo, matConcrete);
        altarStep.position.set(px - sgn * (L.quayW * 0.5 + 0.26 * S), L.dockFloorH + 0.26 * S, 0);
        animGroup.add(altarStep);

        for (const rxOff of [-0.95 * S, 0.95 * S]) {
            const rail = makeMesh(`quay_rail_${tag}_${rxOff > 0 ? 'a' : 'b'}`, railGeo, matSteel);
            rail.position.set(px + rxOff, L.quayH + 0.16 * S, 0);
            animGroup.add(rail);
            for (const sz of [-1, 1]) {
                const bmp = makeMesh(`rail_bumper_${tag}_${rxOff > 0 ? 'a' : 'b'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matPrimary);
                bmp.position.set(px + rxOff, L.quayH + 0.30 * S, sz * (L.quayD * 0.5 - 0.36 * S));
                animGroup.add(bmp);
            }
        }
    }
    railGeo.dispose(); bumperGeo.dispose(); quayStepGeo.dispose();

    // ---- 2. Heavy Sill Beams, Rail Bogie Trucks & A-Frame Portal Legs ----
    const bogieHousingGeo = makeRoundedBox(2.25 * S, 0.78 * S, 2.05 * S, 0.08 * S, 1, 2.5);
    const wheelGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rWheel, -0.14 * S], [L.rWheel, 0.14 * S], [0, 0.14 * S]
    ], 12);
    wheelGeo.rotateZ(Math.PI * 0.5);
    const haunchGeo = bakeConvexEdgeHighlight(makeRoundedBox(2.45 * S, 2.15 * S, 3.85 * S, 0.14 * S, 2, 2.5, 0.86));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pierX;

        const sill = markNamedPart(makeMesh(`gantry_sill_beam_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(2.05 * S, 1.05 * S, 10.6 * S, 0.10 * S, 2, 2.5)), matSteel));
        sill.position.set(px, L.railTopY + 0.96 * S, 0);
        animGroup.add(sill);

        for (const bz of [-3.9 * S, 3.9 * S]) {
            const bTag = bz > 0 ? 'f' : 'b';
            const bogie = makeMesh(`bogie_truck_${tag}_${bTag}`, bogieHousingGeo, matPrimary);
            bogie.position.set(px, L.railTopY + 0.46 * S, bz);
            animGroup.add(bogie);

            for (const wx of [-0.95 * S, 0.95 * S]) {
                for (const wz of [-0.55 * S, 0.55 * S]) {
                    const wh = makeMesh(`bogie_wheel_${tag}_${bTag}_${wx > 0 ? 'o' : 'i'}_${wz > 0 ? 'f' : 'b'}`, wheelGeo, matBrightSteel);
                    wh.position.set(px + wx, L.railTopY + L.rWheel * 0.85, bz + wz);
                    animGroup.add(wh);
                }
            }
        }

        const haunch = markNamedPart(makeMesh(`leg_haunch_${tag}`, haunchGeo, matPrimary));
        haunch.position.set(px, L.girderBotY - 0.82 * S, 0);
        animGroup.add(haunch);

        const legFront = markNamedPart(makeStrutBetween(`gantry_leg_${tag}_f`,
            [px, L.legBaseY, 4.35 * S], [px, L.girderBotY - 0.65 * S, 1.15 * S],
            [0.64 * S, 0.52 * S], matPrimary, { embed: 0.25 * S, radialSeg: 8, parent: animGroup }
        ));
        const legRear = markNamedPart(makeStrutBetween(`gantry_leg_${tag}_b`,
            [px, L.legBaseY, -4.35 * S], [px, L.girderBotY - 0.65 * S, -1.15 * S],
            [0.64 * S, 0.52 * S], matPrimary, { embed: 0.25 * S, radialSeg: 8, parent: animGroup }
        ));
        void legFront; void legRear;

        const tieMidY = L.legBaseY + (L.girderBotY - L.legBaseY) * 0.46;
        const tieMidZ = 2.82 * S;
        makeStrutBetween(`leg_tie_mid_${tag}`, [px, tieMidY, -tieMidZ], [px, tieMidY, tieMidZ], 0.34 * S, matSecondary, { embed: 0.18 * S, radialSeg: 8, parent: animGroup });
        const tieLowY = L.legBaseY + (L.girderBotY - L.legBaseY) * 0.18;
        const tieLowZ = 3.72 * S;
        makeStrutBetween(`leg_tie_low_${tag}`, [px, tieLowY, -tieLowZ], [px, tieLowY, tieLowZ], 0.28 * S, matSteel, { embed: 0.18 * S, radialSeg: 8, parent: animGroup });

        makeStrutBetween(`leg_xbrace_a_${tag}`, [px + 0.08 * S, tieLowY, -tieLowZ * 0.92], [px + 0.08 * S, tieMidY, tieMidZ * 0.92], 0.16 * S, matSteel, { embed: 0.16 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`leg_xbrace_b_${tag}`, [px - 0.08 * S, tieLowY, tieLowZ * 0.92], [px - 0.08 * S, tieMidY, -tieMidZ * 0.92], 0.16 * S, matSteel, { embed: 0.16 * S, radialSeg: 6, parent: animGroup });

        makeStrutBetween(`leg_knee_brace_${tag}`, [px, L.girderBotY - 3.6 * S, 0], [px - sgn * 3.1 * S, L.girderBotY + 0.25 * S, 0], 0.34 * S, matSteel, { embed: 0.22 * S, radialSeg: 8, parent: animGroup });
    }
    bogieHousingGeo.dispose(); wheelGeo.dispose(); haunchGeo.dispose();

    // ---- 3. Main Box Girder, Stiffeners, Catwalk & 512px Shipyard Signage ----
    const mainGirder = markNamedPart(makeMesh('gantry_main_girder', bakeConvexEdgeHighlight(makeRoundedBox(L.girderW, L.girderH, L.girderD, 0.18 * S, 2, 2.55)), matPrimary));
    mainGirder.position.set(0, L.girderBotY + L.girderH * 0.5, 0);
    animGroup.add(mainGirder);

    const lowerFlange = makeMesh('girder_lower_flange', makeRoundedBox(L.girderW - 0.30 * S, 0.36 * S, L.girderD + 0.44 * S, 0.06 * S, 1, 2.5), matSteel);
    lowerFlange.position.set(0, L.girderBotY + 0.14 * S, 0);
    const upperFlange = makeMesh('girder_upper_flange', makeRoundedBox(L.girderW - 0.24 * S, 0.34 * S, L.girderD + 0.38 * S, 0.06 * S, 1, 2.5), matSecondary);
    upperFlange.position.set(0, L.girderTopY - 0.12 * S, 0);
    animGroup.add(lowerFlange, upperFlange);

    const endCapGeo = makeRoundedBox(0.42 * S, L.girderH + 0.22 * S, L.girderD + 0.18 * S, 0.08 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`girder_end_cap_${sgn > 0 ? 'l' : 'r'}`, endCapGeo, matSecondary);
        cap.position.set(sgn * (L.girderW * 0.5 - 0.08 * S), L.girderBotY + L.girderH * 0.5, 0);
        animGroup.add(cap);
    }
    endCapGeo.dispose();

    const ribGeo = makeRoundedBox(0.28 * S, L.girderH - 0.64 * S, 0.22 * S, 0.04 * S, 1, 2.5);
    const ribCount = 8;
    for (let ri = 0; ri < ribCount; ri++) {
        const rx = -L.girderW * 0.42 + (ri / (ribCount - 1)) * (L.girderW * 0.84);
        if (Math.abs(rx) < 3.6 * S) continue;
        for (const sz of [-1, 1]) {
            const rib = makeMesh(`girder_web_rib_${ri + 1}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matSteel);
            rib.position.set(rx, L.girderBotY + L.girderH * 0.5, sz * (L.girderD * 0.5 + 0.06 * S));
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    const catwalkDeck = markNamedPart(makeMesh('girder_catwalk_deck', makeRoundedBox(L.girderW - 1.2 * S, 0.18 * S, 1.05 * S, 0.04 * S, 1, 2.5), matSteel));
    catwalkDeck.position.set(0, L.girderTopY + 0.14 * S, -L.girderD * 0.5 - 0.42 * S);
    const catwalkHandrail = makeMesh('girder_catwalk_rail', makeRoundedBox(L.girderW - 1.4 * S, 0.12 * S, 0.12 * S, 0.03 * S, 1, 2.5), matSecondary);
    catwalkHandrail.position.set(0, L.girderTopY + 1.18 * S, -L.girderD * 0.5 - 0.88 * S);
    animGroup.add(catwalkDeck, catwalkHandrail);

    const postGeo = makeRoundedBox(0.12 * S, 1.08 * S, 0.12 * S, 0.025 * S, 1, 2.5);
    for (let pi = 0; pi < 7; pi++) {
        const px = -L.girderW * 0.44 + (pi / 6) * (L.girderW * 0.88);
        const post = makeMesh(`catwalk_post_${pi + 1}`, postGeo, matSteel);
        post.position.set(px, L.girderTopY + 0.66 * S, -L.girderD * 0.5 - 0.88 * S);
        animGroup.add(post);
    }
    postGeo.dispose();

    const matSign = makeCanvasDecal('mat_gantry_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2C12E';
        ctx2d.fillRect(0, 0, w, 24);
        ctx2d.fillRect(0, h - 24, w, 24);
        ctx2d.fillStyle = '#1E242E';
        for (let sx = -24; sx < w; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0); ctx2d.lineTo(sx + 20, 0); ctx2d.lineTo(sx + 8, 24); ctx2d.lineTo(sx - 12, 24);
            ctx2d.closePath(); ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h - 24); ctx2d.lineTo(sx + 20, h - 24); ctx2d.lineTo(sx + 8, h); ctx2d.lineTo(sx - 12, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 62px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DRYDOCK 04 · 600T', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.14, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });

    mountSurfaceDecal('gantry_sign_front', mainGirder, matSign, [6.4 * S, 1.85 * S], { face: '+z', offsetUV: [0, 0], surfaceOffset: 0.025 * S, parent: animGroup });
    mountSurfaceDecal('gantry_sign_back', mainGirder, matSign, [6.4 * S, 1.85 * S], { face: '-z', offsetUV: [0, 0], surfaceOffset: 0.025 * S, parent: animGroup });

    // ---- 4. Asymmetric Machinery Winch House & Aviation Mast ----
    const winchX = L.pierX * 0.62;
    const winchHouse = markNamedPart(makeMesh('gantry_winch_house', bakeConvexEdgeHighlight(makeRoundedBox(5.6 * S, L.winchH, 3.0 * S, 0.14 * S, 2, 2.5)), matSecondary));
    winchHouse.position.set(winchX, L.girderTopY + L.winchH * 0.5 - 0.04 * S, 0.08 * S);
    animGroup.add(winchHouse);

    const winchRoof = makeMesh('gantry_winch_roof', makeRoundedBox(5.9 * S, 0.28 * S, 3.3 * S, 0.08 * S, 1, 2.5), matPrimary);
    winchRoof.position.set(winchX, L.girderTopY + L.winchH + 0.04 * S, 0.08 * S);
    const winchLouver = makeMesh('gantry_winch_louver', makeRecessedPanel(2.4 * S, 1.15 * S, 0.34 * S, 0.18 * S, 0.20 * S, 0.04 * S), matSteel);
    winchLouver.position.set(winchX, L.girderTopY + L.winchH * 0.52, 1.62 * S);
    const winchExhaust = makeMesh('gantry_winch_exhaust', makeLatheProfile([[0, 0], [0.28 * S, 0], [0.24 * S, 0.95 * S], [0.32 * S, 1.05 * S], [0, 1.05 * S]], 10), matSteel);
    winchExhaust.position.set(winchX - 1.85 * S, L.girderTopY + L.winchH + 0.12 * S, -0.55 * S);
    animGroup.add(winchRoof, winchLouver, winchExhaust);

    const mastBaseY = L.girderTopY + L.winchH + 0.14 * S;
    const mastX = winchX + 1.85 * S;
    const aviationMast = markNamedPart(makeMesh('gantry_aviation_mast', makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.22 * S, 0.45 * S], [0.12 * S, L.mastH], [0, L.mastH]
    ], 10), matBrightSteel));
    aviationMast.position.set(mastX, mastBaseY, 0.08 * S);
    const mastCrossbar = makeMesh('gantry_mast_crossbar', makeRoundedBox(1.45 * S, 0.12 * S, 0.12 * S, 0.03 * S, 1, 2.5), matSteel);
    mastCrossbar.position.set(mastX, mastBaseY + L.mastH * 0.72, 0.08 * S);
    const aviationBeacon = markNamedPart(makeMesh('gantry_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false));
    aviationBeacon.position.set(mastX, mastBaseY + L.mastH + L.rBeacon * 0.72, 0.08 * S);
    animGroup.add(aviationMast, mastCrossbar, aviationBeacon);

    // ---- 5. Articulated Sliding Trolley, Operator Cab & Heavy Hoist Block ----
    const trolleyPivot = markNamedPart(mountPivotAtLocal('trolley_pivot', animGroup, [0, L.girderBotY, 0], {
        role: 'gantry_trolley', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [-L.trolleyTravel, L.trolleyTravel] }, defaultOpenRatio: 0.35
    }));
    const trolleyOffset = makeOffsetGroup(trolleyPivot, 'trolley_offset', [0, 0, 0], [-L.span * 0.14, 0, 0]);

    const trolleyFrame = markNamedPart(makeMesh('trolley_carriage', bakeConvexEdgeHighlight(makeRoundedBox(L.trolleyW, L.trolleyH, L.trolleyD, 0.12 * S, 2, 2.5)), matSteel));
    trolleyFrame.position.set(0, L.girderH + L.trolleyH * 0.42, 0);
    trolleyOffset.add(trolleyFrame);

    const drumGeo = makeLatheProfile([[0, -0.78 * S], [0.46 * S, -0.78 * S], [0.46 * S, 0.78 * S], [0, 0.78 * S]], 12);
    drumGeo.rotateZ(Math.PI * 0.5);
    for (const dz of [-0.95 * S, 0.95 * S]) {
        const drum = makeMesh(`trolley_winch_drum_${dz > 0 ? 'f' : 'b'}`, drumGeo, matBrightSteel);
        drum.position.set(0, L.girderH + L.trolleyH * 0.72, dz);
        trolleyOffset.add(drum);
    }
    drumGeo.dispose();

    const cabHanger = makeMesh('operator_cab_hanger', makeRoundedBox(1.85 * S, 1.35 * S, 1.45 * S, 0.08 * S, 1, 2.5), matSteel);
    cabHanger.position.set(0, -0.45 * S, L.girderD * 0.5 + 0.95 * S);
    const operatorCab = markNamedPart(makeMesh('operator_cab_shell', bakeConvexEdgeHighlight(makeRoundedBox(2.45 * S, 2.15 * S, 2.35 * S, 0.14 * S, 2, 2.5, 0.92)), matSecondary));
    operatorCab.position.set(0, -1.95 * S, L.girderD * 0.5 + 1.15 * S);
    const cabGlass = makeMesh('operator_cab_glass', makeRoundedBox(2.15 * S, 1.22 * S, 2.12 * S, 0.08 * S, 1, 2.5), matGlass, false);
    cabGlass.position.set(0, -1.85 * S, L.girderD * 0.5 + 1.32 * S);
    const cabConsoleGlow = makeMesh('operator_cab_console', makeRoundedBox(1.45 * S, 0.28 * S, 0.42 * S, 0.04 * S, 1, 2.5), matGlow, false);
    cabConsoleGlow.position.set(0, -2.55 * S, L.girderD * 0.5 + 1.75 * S);
    trolleyOffset.add(cabHanger, operatorCab, cabGlass, cabConsoleGlow);

    const hoistY = -L.hoistDrop;
    const spreader = markNamedPart(makeMesh('hoist_spreader_beam', bakeConvexEdgeHighlight(makeRoundedBox(4.2 * S, 0.76 * S, 1.28 * S, 0.08 * S, 2, 2.5)), matPrimary));
    spreader.position.set(0, hoistY, 0);
    const sheaveBlock = makeMesh('hoist_sheave_block', makeRoundedBox(2.2 * S, 0.92 * S, 0.96 * S, 0.08 * S, 1, 2.5), matSteel);
    sheaveBlock.position.set(0, hoistY + 0.68 * S, 0);
    trolleyOffset.add(spreader, sheaveBlock);

    for (const cx of [-0.72 * S, 0.72 * S]) {
        for (const cz of [-0.34 * S, 0.34 * S]) {
            makeStrutBetween(`hoist_cable_${cx > 0 ? 'l' : 'r'}_${cz > 0 ? 'f' : 'b'}`,
                [cx, 0.25 * S, cz], [cx, hoistY + 0.85 * S, cz],
                0.055 * S, matBrightSteel, { embed: 0.15 * S, radialSeg: 6, parent: trolleyOffset }
            );
        }
    }

    const hookCurve = [
        [0, 0.12 * S, 0],
        [0, -0.45 * S, 0],
        [0, -0.88 * S, 0.24 * S],
        [0, -1.12 * S, 0.02 * S],
        [0, -0.96 * S, -0.34 * S],
        [0, -0.64 * S, -0.42 * S]
    ];
    const hookGeo = makeTaperedTube(hookCurve, [0.16 * S, 0.14 * S, 0.15 * S, 0.14 * S, 0.11 * S, 0.07 * S], 14, 8);
    for (const hx of [-1.45 * S, 1.45 * S]) {
        const hook = makeMesh(`hoist_hook_${hx > 0 ? 'l' : 'r'}`, hookGeo, matBrightSteel);
        hook.position.set(hx, hoistY - 0.32 * S, 0);
        trolleyOffset.add(hook);
    }
    hookGeo.dispose();

    // ---- 6. Optional Asymmetric Service Access Tower (Structure Knob 1) ----
    if (L.hasServiceTower) {
        const towerX = L.pierX + L.quayW * 0.5 + 1.25 * S;
        const towerH = L.girderBotY - L.quayH + 1.2 * S;
        const towerShaft = markNamedPart(makeMesh('service_tower_shaft', makeRoundedBox(2.15 * S, towerH, 2.35 * S, 0.10 * S, 2, 2.5), matSteel));
        towerShaft.position.set(towerX, L.quayH + towerH * 0.5 - 0.06 * S, 0);
        animGroup.add(towerShaft);

        const towerBase = makeMesh('service_tower_plinth', makeRoundedBox(2.65 * S, L.quayH, 2.95 * S, 0.10 * S, 1, 2.5), matDarkConc);
        towerBase.position.set(towerX, L.quayH * 0.5, 0);
        animGroup.add(towerBase);

        const towerDoor = markNamedPart(makeMesh('service_tower_entry_vestibule', makeRecessedPanel(1.35 * S, 2.25 * S, 0.42 * S, 0.16 * S, 0.26 * S, 0.04 * S), matSecondary));
        towerDoor.position.set(towerX, L.quayH + 1.15 * S, 1.26 * S);
        animGroup.add(towerDoor);

        const landingGeo = makeRoundedBox(2.65 * S, 0.26 * S, 2.85 * S, 0.05 * S, 1, 2.5);
        for (let li = 1; li <= 3; li++) {
            const ly = L.quayH + (towerH * li) / 4;
            const landing = makeMesh(`service_tower_landing_${li}`, landingGeo, matPrimary);
            landing.position.set(towerX, ly, 0);
            animGroup.add(landing);
        }
        landingGeo.dispose();

        const towerBridge = makeMesh('service_tower_bridge', makeRoundedBox(2.6 * S, 0.34 * S, 1.55 * S, 0.05 * S, 1, 2.5), matSecondary);
        towerBridge.position.set(towerX - 1.45 * S, L.girderBotY + 0.55 * S, 0);
        animGroup.add(towerBridge);
    }

    // ---- 7. Optional Floodlight Towers, Work Lights & Quay Bollards (Structure Knob 2) ----
    if (L.hasFloodlights) {
        const poleGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.14 * S, 3.8 * S], [0, 3.8 * S]], 8);
        const lampHeadGeo = makeRoundedBox(0.88 * S, 0.44 * S, 0.46 * S, 0.06 * S, 1, 2.5);
        const lensGeo = makeRoundedBox(0.72 * S, 0.28 * S, 0.12 * S, 0.03 * S, 1, 2.5);
        const bollardGeo = makeLatheProfile([[0, 0], [0.34 * S, 0], [0.24 * S, 0.18 * S], [0.20 * S, 0.62 * S], [0.32 * S, 0.72 * S], [0, 0.72 * S]], 10);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hostPlinth = quayPlinths[tag];
            for (const fz of [-0.82, 0.82]) {
                const fTag = fz > 0 ? 'f' : 'b';
                const pole = makeMesh(`quay_flood_pole_${tag}_${fTag}`, poleGeo, matSteel);
                placeOnPlinth(pole, hostPlinth, { xRatio: sgn * 0.72, zRatio: fz, margin: 0.35 * S, embed: 0.05 * S });
                animGroup.add(pole);

                const head = makeMesh(`quay_flood_head_${tag}_${fTag}`, lampHeadGeo, matSecondary);
                head.position.set(pole.position.x, pole.position.y + 3.85 * S, pole.position.z);
                head.rotation.y = sgn > 0 ? -Math.PI * 0.35 : Math.PI * 0.35;
                animGroup.add(head);

                const lens = makeMesh(`quay_flood_lens_${tag}_${fTag}`, lensGeo, matGlow, false);
                lens.position.set(pole.position.x - sgn * 0.20 * S, pole.position.y + 3.82 * S, pole.position.z);
                lens.rotation.y = head.rotation.y;
                animGroup.add(lens);
            }

            const bollard = makeMesh(`quay_bollard_${tag}`, bollardGeo, matDarkConc);
            placeOnPlinth(bollard, hostPlinth, { xRatio: -sgn * 0.76, zRatio: 0.0, margin: 0.30 * S, embed: 0.04 * S });
            animGroup.add(bollard);
        }

        const underLampGeo = makeRoundedBox(0.92 * S, 0.24 * S, 0.56 * S, 0.04 * S, 1, 2.5);
        for (const ux of [-L.pierX * 0.55, L.pierX * 0.55]) {
            const uLamp = makeMesh(`girder_under_light_${ux > 0 ? 'l' : 'r'}`, underLampGeo, matGlow, false);
            uLamp.position.set(ux, L.girderBotY - 0.10 * S, 0);
            animGroup.add(uLamp);
        }
        poleGeo.dispose(); lampHeadGeo.dispose(); lensGeo.dispose(); bollardGeo.dispose(); underLampGeo.dispose();
    }

    // ---- 8. Standard Sockets & Analytical Architecture Colliders ----
    addSocket('front_entry', animGroup, [L.pierX, L.quayH, L.quayD * 0.5 + 0.45 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [mastX, mastBaseY + L.mastH + 0.65 * S, 0.08 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('hoist_hook', trolleyOffset, [0, hoistY - 1.15 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_quay_left', type: 'box', parentNode: animGroup,
        center: [L.pierX, L.girderBotY * 0.5, 0],
        halfExtents: [L.quayW * 0.52, L.girderBotY * 0.5, L.quayD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_quay_right', type: 'box', parentNode: animGroup,
        center: [-L.pierX, L.girderBotY * 0.5, 0],
        halfExtents: [L.quayW * 0.52, L.girderBotY * 0.5, L.quayD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_drydock_floor', type: 'box', parentNode: animGroup,
        center: [0, L.dockFloorH * 0.5, 0],
        halfExtents: [basinW * 0.5, L.dockFloorH * 0.5, L.quayD * 0.48],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_main_girder', type: 'box', parentNode: animGroup,
        center: [0, L.girderBotY + (L.girderH + L.winchH) * 0.5, 0],
        halfExtents: [L.girderW * 0.5, (L.girderH + L.winchH) * 0.5, L.girderD * 0.62],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}