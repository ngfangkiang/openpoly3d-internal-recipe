// Asset: launch_pad_flame_trench | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16D_world_landmark) | Rig: static_diorama | 24-34m Launch Complex
export const meta = {
    id: 'launch_pad_flame_trench',
    name: 'Launch Pad Flame Trench',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 11.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'rocket_launch_pad'],
    sceneTags: ['spaceport', 'launch_pad', 'flame_trench', 'landmark', 'aerospace', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_concrete', options: ['orbital_concrete', 'mars_colony', 'deep_space_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.14, step: 0.02 },
        hasDelugeRig: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.02 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Launch Complex',
            values: { colorway: 'orbital_concrete', accentColor: '', towerHeightRatio: 1.0, hasDelugeRig: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Red Frontier Pad',
            values: { colorway: 'mars_colony', accentColor: '', towerHeightRatio: 0.88, hasDelugeRig: false, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Heavy-Lift Super Pad',
            values: { colorway: 'orbital_concrete', accentColor: '', towerHeightRatio: 1.14, hasDelugeRig: true, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Countdown Pad',
            values: { colorway: 'deep_space_slate', accentColor: '#00E5FF', towerHeightRatio: 1.04, hasDelugeRig: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Deluge Test Stand',
            values: { colorway: 'mars_colony', accentColor: '#FF9E2C', towerHeightRatio: 0.96, hasDelugeRig: true, hasFloodlights: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['heavy_lift_launch_rocket', 'crawler_transporter_platform', 'mission_control_radar_dome', 'cryogenic_propellant_tank_farm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_concrete', 'mars_colony', 'deep_space_slate'], 'orbital_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeightRatio = clamp(options.towerHeightRatio, 0.88, 1.14, 1.0);
    const hasDelugeRig = options.hasDelugeRig !== undefined ? Boolean(options.hasDelugeRig) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeightRatio, hasDelugeRig, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_concrete: {
            concrete: '#B5BAC2', darkConcrete: '#4E5560', gantry: '#C84B31',
            steel: '#9AA6B4', darkSteel: '#343B44', hazard: '#E5A93B', pipe: '#D6DEE8', glow: '#FF9E2C'
        },
        mars_colony: {
            concrete: '#BFA693', darkConcrete: '#5C483D', gantry: '#D66838',
            steel: '#A6A19B', darkSteel: '#3A3330', hazard: '#F0B642', pipe: '#D8CFC6', glow: '#FF9E2C'
        },
        deep_space_slate: {
            concrete: '#7D8796', darkConcrete: '#343B47', gantry: '#385A82',
            steel: '#B2C0CF', darkSteel: '#232832', hazard: '#E8B84B', pipe: '#C8D6E6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        baseW: 16.8 * S,
        baseH: 1.05 * S,
        baseD: 15.6 * S,
        trenchW: 5.2 * S,
        wallW: 4.8 * S,
        wallH: 4.35 * S,
        wallD: 13.4 * S,
        deckThick: 0.72 * S,
        deckBridgeD: 3.6 * S,
        apertureW: 5.0 * S,
        apertureD: 5.8 * S,
        towerX: -5.25 * S,
        towerZ: -3.25 * S,
        towerW: 3.15 * S,
        towerD: 3.15 * S,
        towerH: 18.6 * S * towerHeightRatio,
        spireH: 4.4 * S * towerHeightRatio,
        mastX: 5.75 * S,
        mastZ: 4.85 * S,
        mastH: 11.4 * S * towerHeightRatio,
        rTank: 1.18 * S,
        rPipe: 0.24 * S,
        rBeacon: 0.28 * S
    });

    const deckTopY = L.baseH + L.wallH + L.deckThick;
    const wallCenterX = L.trenchW * 0.5 + L.wallW * 0.5;
    const towerBaseY = deckTopY - 0.04 * S;
    const towerTopY = towerBaseY + L.towerH;

    const matConcrete = makeMat('mat_pad_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matDarkConcrete = makeMat('mat_pad_dark_concrete', 'stone_mineral', {
        color: pal.darkConcrete, roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matGantry = makeMat('mat_pad_gantry', 'primary_surface', {
        color: pal.gantry, roughness: 0.44, metalness: 0.14, microTexture: true, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_pad_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'panel_lines'
    });
    const matDarkSteel = makeMat('mat_pad_dark_steel', 'metal_hardware', {
        color: pal.darkSteel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82
    });
    const matHazard = makeMat('mat_pad_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.38, metalness: 0.16
    });
    const matPipe = makeMat('mat_pad_pipe', 'metal_hardware', {
        color: pal.pipe, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_pad_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pad_concrete) matByName.mat_pad_concrete.color.set(p.concrete);
        if (matByName.mat_pad_dark_concrete) matByName.mat_pad_dark_concrete.color.set(p.darkConcrete);
        if (matByName.mat_pad_gantry) matByName.mat_pad_gantry.color.set(p.gantry);
        if (matByName.mat_pad_steel) matByName.mat_pad_steel.color.set(p.steel);
        if (matByName.mat_pad_dark_steel) matByName.mat_pad_dark_steel.color.set(p.darkSteel);
        if (matByName.mat_pad_hazard) matByName.mat_pad_hazard.color.set(p.hazard);
        if (matByName.mat_pad_pipe) matByName.mat_pad_pipe.color.set(p.pipe);
        if (matByName.mat_pad_beacon) {
            matByName.mat_pad_beacon.color.set(g);
            setDayEmissive(matByName.mat_pad_beacon, g, 0.35);
            setNightEmissive(matByName.mat_pad_beacon, g, 1.75);
        }
    });

    // 1. Foundation Apron & Perimeter Step
    const foundation = markNamedPart(makeMesh(
        'pad_foundation_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.16 * S, 2, L.smooth)),
        matDarkConcrete
    ));
    foundation.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(foundation);

    const apronCurb = makeMesh(
        'pad_apron_curb',
        makeRoundedBox(L.baseW + 0.85 * S, 0.38 * S, L.baseD + 0.85 * S, 0.10 * S, 1, L.smooth),
        matConcrete
    );
    apronCurb.position.set(0, 0.19 * S, 0);
    animGroup.add(apronCurb);

    // Scorched Trench Floor Slab (stepped cleanly proud of foundation top)
    const trenchFloor = markNamedPart(makeMesh(
        'pad_trench_floor',
        makeRoundedBox(L.trenchW + 0.12 * S, 0.26 * S, L.wallD + 1.2 * S, 0.06 * S, 1, L.smooth),
        matDarkSteel
    ));
    trenchFloor.position.set(0, L.baseH + 0.11 * S, 0);
    animGroup.add(trenchFloor);

    // 2. Twin Reinforced Concrete Flame Trench Blast Walls
    const wallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.14 * S, 2, L.smooth, 0.94));
    const wallL = markNamedPart(makeMesh('pad_trench_wall_l', wallGeo, matConcrete));
    wallL.position.set(wallCenterX, L.baseH + L.wallH * 0.5 - 0.03 * S, 0);
    const wallR = markNamedPart(makeMesh('pad_trench_wall_r', wallGeo, matConcrete));
    wallR.position.set(-wallCenterX, L.baseH + L.wallH * 0.5 - 0.03 * S, 0);
    animGroup.add(wallL, wallR);
    wallGeo.dispose();

    // Inner Trench Thermal Liner Plates (stepped inward >= 0.03m)
    const linerGeo = makeRoundedBox(0.24 * S, L.wallH * 0.82, L.wallD - 0.65 * S, 0.05 * S, 1, L.smooth);
    for (const sx of [-1, 1]) {
        const liner = makeMesh(`pad_trench_liner_${sx > 0 ? 'l' : 'r'}`, linerGeo, matDarkSteel);
        liner.position.set(sx * (L.trenchW * 0.5 + 0.08 * S), L.baseH + L.wallH * 0.46, 0);
        animGroup.add(liner);
    }
    linerGeo.dispose();

    // Outer Concrete Buttress Ribs (Left & Right flanks)
    const buttressPts = [
        [0, 0], [1.15 * S, 0], [0.88 * S, L.wallH * 0.42], [0.36 * S, L.wallH * 0.92], [0, L.wallH * 0.92]
    ];
    const buttressGeo = makeBeveledExtrude(buttressPts, 0.52 * S, 0.05 * S, { axis: 'z', bevelSegments: 2 });
    const buttressZs = [-4.6 * S, -1.6 * S, 1.6 * S, 4.6 * S];
    for (const sx of [-1, 1]) {
        for (const [bi, bz] of buttressZs.entries()) {
            const rib = makeMesh(`pad_buttress_${sx > 0 ? 'l' : 'r'}_${bi + 1}`, buttressGeo, matDarkConcrete);
            rib.position.set(sx * (wallCenterX + L.wallW * 0.46), L.baseH - 0.02 * S, bz);
            if (sx < 0) rib.rotation.y = Math.PI;
            animGroup.add(rib);
        }
    }
    buttressGeo.dispose();

    // 3. Central Double-Sided Refractory Flame Deflector Wedge
    const deflPts = [
        [-3.45 * S, 0], [3.45 * S, 0], [2.45 * S, 0.48 * S], [1.28 * S, 1.38 * S],
        [0.24 * S, 2.55 * S], [-0.24 * S, 2.55 * S], [-1.28 * S, 1.38 * S], [-2.45 * S, 0.48 * S]
    ];
    const deflGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(deflPts, L.trenchW - 0.36 * S, 0.08 * S, { axis: 'x', bevelSegments: 2 }));
    const deflector = markNamedPart(makeMesh('pad_flame_deflector', deflGeo, matDarkSteel));
    deflector.position.set(0, L.baseH + 0.18 * S, 0);
    animGroup.add(deflector);
    deflGeo.dispose();

    // Deflector Steel Ridge Cap & Baffle Ribs
    const ridgeCap = makeMesh('pad_deflector_ridge_cap', makeRoundedBox(L.trenchW - 0.24 * S, 0.26 * S, 0.62 * S, 0.06 * S, 1, L.smooth), matHazard);
    ridgeCap.position.set(0, L.baseH + 2.72 * S, 0);
    animGroup.add(ridgeCap);

    const baffleGeo = makeRoundedBox(0.22 * S, 1.45 * S, 3.6 * S, 0.04 * S, 1, L.smooth);
    for (const bx of [-1.45 * S, 0, 1.45 * S]) {
        const baf = makeMesh(`pad_deflector_baffle_${bx === 0 ? 'c' : bx > 0 ? 'l' : 'r'}`, baffleGeo, matSteel);
        baf.position.set(bx, L.baseH + 0.92 * S, 0);
        animGroup.add(baf);
    }
    baffleGeo.dispose();

    // 4. Launch Table Deck Framing the Central Exhaust Aperture
    const deckBridgeW = L.trenchW + L.wallW * 2 + 0.32 * S;
    const deckBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(deckBridgeW, L.deckThick, L.deckBridgeD, 0.12 * S, 2, L.smooth));
    const deckFront = markNamedPart(makeMesh('pad_launch_deck_front', deckBridgeGeo, matConcrete));
    deckFront.position.set(0, L.baseH + L.wallH + L.deckThick * 0.5 - 0.04 * S, L.apertureD * 0.5 + L.deckBridgeD * 0.5);
    const deckRear = markNamedPart(makeMesh('pad_launch_deck_rear', deckBridgeGeo, matConcrete));
    deckRear.position.set(0, L.baseH + L.wallH + L.deckThick * 0.5 - 0.04 * S, -(L.apertureD * 0.5 + L.deckBridgeD * 0.5));
    animGroup.add(deckFront, deckRear);
    deckBridgeGeo.dispose();

    const sideDeckGeo = makeRoundedBox(L.wallW + 0.24 * S, L.deckThick - 0.04 * S, L.apertureD + 0.16 * S, 0.10 * S, 2, L.smooth);
    for (const sx of [-1, 1]) {
        const sDeck = makeMesh(`pad_launch_deck_${sx > 0 ? 'l' : 'r'}`, sideDeckGeo, matConcrete);
        sDeck.position.set(sx * (wallCenterX + 0.04 * S), L.baseH + L.wallH + L.deckThick * 0.5 - 0.06 * S, 0);
        animGroup.add(sDeck);
    }
    sideDeckGeo.dispose();

    // Exhaust Aperture Armored Coaming Ring (4 stepped beams around the central blast opening)
    const coamH = 0.42 * S;
    const coamFBGeo = makeRoundedBox(L.apertureW + 0.88 * S, coamH, 0.44 * S, 0.06 * S, 1, L.smooth);
    const coamLRGeo = makeRoundedBox(0.44 * S, coamH - 0.03 * S, L.apertureD + 0.04 * S, 0.06 * S, 1, L.smooth);
    for (const sz of [-1, 1]) {
        const cfb = makeMesh(`pad_aperture_coaming_${sz > 0 ? 'f' : 'b'}`, coamFBGeo, matHazard);
        cfb.position.set(0, deckTopY + coamH * 0.5 - 0.04 * S, sz * (L.apertureD * 0.5 + 0.18 * S));
        animGroup.add(cfb);
    }
    for (const sx of [-1, 1]) {
        const clr = makeMesh(`pad_aperture_coaming_${sx > 0 ? 'l' : 'r'}`, coamLRGeo, matDarkSteel);
        clr.position.set(sx * (L.apertureW * 0.5 + 0.18 * S), deckTopY + coamH * 0.5 - 0.05 * S, 0);
        animGroup.add(clr);
    }
    coamFBGeo.dispose(); coamLRGeo.dispose();

    // 4 Chunky Rocket Hold-Down Clamps Around Aperture
    const clampBaseGeo = makeRoundedBox(0.95 * S, 1.15 * S, 0.95 * S, 0.08 * S, 2, L.smooth, 0.82);
    const clampJawGeo = makeRoundedBox(0.56 * S, 0.62 * S, 0.72 * S, 0.06 * S, 1, L.smooth);
    const clampCoords = [
        [L.apertureW * 0.5 + 0.48 * S, L.apertureD * 0.34, -Math.PI * 0.5],
        [-L.apertureW * 0.5 - 0.48 * S, L.apertureD * 0.34, Math.PI * 0.5],
        [L.apertureW * 0.5 + 0.48 * S, -L.apertureD * 0.34, -Math.PI * 0.5],
        [-L.apertureW * 0.5 - 0.48 * S, -L.apertureD * 0.34, Math.PI * 0.5]
    ];
    for (const [ci, [cx, cz, cry]] of clampCoords.entries()) {
        const cBase = markNamedPart(makeMesh(`pad_holddown_clamp_${ci + 1}`, clampBaseGeo, matSteel));
        cBase.position.set(cx, deckTopY + 0.54 * S, cz);
        animGroup.add(cBase);
        const cJaw = makeMesh(`pad_holddown_jaw_${ci + 1}`, clampJawGeo, matHazard);
        cJaw.position.set(cx + (cx > 0 ? -0.34 * S : 0.34 * S), deckTopY + 1.16 * S, cz);
        cJaw.rotation.y = cry;
        animGroup.add(cJaw);
        animGroup.add(makeStrutBetween(
            `pad_clamp_strut_${ci + 1}`,
            [cx + (cx > 0 ? 0.52 * S : -0.52 * S), deckTopY, cz],
            [cx, deckTopY + 0.96 * S, cz],
            0.12 * S, matDarkSteel, { embed: 0.04 * S }
        ));
    }
    clampBaseGeo.dispose(); clampJawGeo.dispose();

    // 5. Front Blast Bunker Entry Vestibule + 512px Signage Decals
    const bunkerPortal = markNamedPart(makeMesh(
        'pad_bunker_vestibule',
        makeRecessedPanel(2.45 * S, 2.35 * S, 0.62 * S, 0.28 * S, 0.42 * S, 0.05 * S),
        matDarkSteel
    ));
    bunkerPortal.position.set(wallCenterX, L.baseH + 1.16 * S, L.wallD * 0.5 + 0.14 * S);
    animGroup.add(bunkerPortal);

    const bunkerLight = makeMesh('pad_bunker_beacon', makeRoundedBox(1.15 * S, 0.22 * S, 0.18 * S, 0.04 * S, 1, L.smooth), matGlow, false);
    bunkerLight.position.set(wallCenterX, L.baseH + 2.58 * S, L.wallD * 0.5 + 0.16 * S);
    animGroup.add(bunkerLight);

    const matSignFront = makeCanvasDecal('mat_pad_sign_front', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0);
            ctx2d.lineTo(sx + 22, 0);
            ctx2d.lineTo(sx - 10, 34);
            ctx2d.lineTo(sx - 32, 34);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillRect(0, h - 22, w, 22);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PAD 39A // TRENCH', w * 0.5, h * 0.56, w - 48);
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85
    });
    mountSurfaceDecal('pad_complex_sign_front', wallL, matSignFront, [3.2 * S, 1.15 * S], {
        face: '+z', offsetUV: [0, 1.32 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    const matSignRear = makeCanvasDecal('mat_pad_sign_rear', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BLAST ZONE CLEAR', w * 0.5, h * 0.52, w - 56);
    }, {
        width: 512, height: 192,
        dayEmissive: pal.hazard, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.hazard, nightEmissiveIntensity: 0.72
    });
    mountSurfaceDecal('pad_blast_sign_rear', wallR, matSignRear, [3.1 * S, 1.08 * S], {
        face: '-z', offsetUV: [0, 0.82 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    // 6. Hero Asymmetry: Umbilical Gantry Service Tower (-X Rear Deck)
    const towerGroup = makeGroup('pad_gantry_tower_group');
    animGroup.add(towerGroup);

    const towerPedestal = markNamedPart(makeMesh(
        'pad_gantry_pedestal',
        makeRoundedBox(L.towerW + 0.55 * S, 1.15 * S, L.towerD + 0.55 * S, 0.12 * S, 2, L.smooth),
        matDarkSteel
    ));
    towerPedestal.position.set(L.towerX, towerBaseY + 0.55 * S, L.towerZ);
    towerGroup.add(towerPedestal);

    const colHalfW = L.towerW * 0.44;
    const colHalfD = L.towerD * 0.44;
    const colTopHalfW = colHalfW * 0.74;
    const colTopHalfD = colHalfD * 0.74;
    const colCorners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];

    for (const [ci, [cx, cz]] of colCorners.entries()) {
        towerGroup.add(makeStrutBetween(
            `pad_gantry_col_${ci + 1}`,
            [L.towerX + cx * colHalfW, towerBaseY + 0.35 * S, L.towerZ + cz * colHalfD],
            [L.towerX + cx * colTopHalfW, towerTopY, L.towerZ + cz * colTopHalfD],
            [0.24 * S, 0.18 * S], matGantry, { embed: 0.05 * S }
        ));
    }

    // 5 Stepped Gantry Service Platforms + Diagonal Cross-Braces
    const tierCount = 5;
    for (let ti = 1; ti <= tierCount; ti++) {
        const t = ti / tierCount;
        const tPrev = (ti - 1) / tierCount;
        const ty = towerBaseY + 0.85 * S + (L.towerH - 0.85 * S) * t;
        const tyPrev = towerBaseY + 0.85 * S + (L.towerH - 0.85 * S) * tPrev;
        const tw = L.towerW * (1 - 0.24 * t) + 0.24 * S;
        const td = L.towerD * (1 - 0.24 * t) + 0.24 * S;

        const plat = markNamedPart(makeMesh(
            `pad_gantry_tier_${ti}`,
            makeRoundedBox(tw, 0.34 * S, td, 0.06 * S, 1, L.smooth),
            ti === tierCount ? matHazard : matDarkSteel
        ));
        plat.position.set(L.towerX, ty, L.towerZ);
        towerGroup.add(plat);

        const w0 = colHalfW * (1 - 0.26 * tPrev);
        const w1 = colHalfW * (1 - 0.26 * t);
        const d0 = colHalfD * (1 - 0.26 * tPrev);
        const d1 = colHalfD * (1 - 0.26 * t);

        // Front & Back diagonal X-braces
        towerGroup.add(makeStrutBetween(
            `pad_gantry_brace_f_${ti}`,
            [L.towerX - w0, tyPrev, L.towerZ + d0],
            [L.towerX + w1, ty, L.towerZ + d1],
            0.09 * S, matGantry, { embed: 0.03 * S }
        ));
        towerGroup.add(makeStrutBetween(
            `pad_gantry_brace_b_${ti}`,
            [L.towerX + w0, tyPrev, L.towerZ - d0],
            [L.towerX - w1, ty, L.towerZ - d1],
            0.09 * S, matGantry, { embed: 0.03 * S }
        ));
        // Outer & Inner side diagonal braces
        towerGroup.add(makeStrutBetween(
            `pad_gantry_brace_l_${ti}`,
            [L.towerX + w0, tyPrev, L.towerZ - d0],
            [L.towerX + w1, ty, L.towerZ + d1],
            0.09 * S, matGantry, { embed: 0.03 * S }
        ));
        towerGroup.add(makeStrutBetween(
            `pad_gantry_brace_r_${ti}`,
            [L.towerX - w0, tyPrev, L.towerZ + d0],
            [L.towerX - w1, ty, L.towerZ - d1],
            0.09 * S, matGantry, { embed: 0.03 * S }
        ));
    }

    // Elevator Core Shaft Inside Gantry
    const elevatorCore = makeMesh(
        'pad_gantry_elevator_core',
        makeRoundedBox(L.towerW * 0.42, L.towerH - 0.6 * S, L.towerD * 0.42, 0.08 * S, 1, L.smooth),
        matSteel
    );
    elevatorCore.position.set(L.towerX, towerBaseY + L.towerH * 0.5, L.towerZ);
    towerGroup.add(elevatorCore);

    // Horizontal Umbilical Swing Arm + Crew Access Bridge Extending Toward Launch Centerline
    const armY = towerBaseY + L.towerH * 0.76;
    const armLen = Math.abs(L.towerX) - 1.15 * S;
    const umbilicalArm = markNamedPart(makeMesh(
        'pad_umbilical_swing_arm',
        makeRoundedBox(armLen, 0.72 * S, 0.92 * S, 0.08 * S, 2, L.smooth),
        matGantry
    ));
    umbilicalArm.position.set(L.towerX + armLen * 0.5 + 0.32 * S, armY, L.towerZ + 0.35 * S);
    towerGroup.add(umbilicalArm);

    const armHead = makeMesh(
        'pad_umbilical_coupler',
        makeRoundedBox(0.68 * S, 0.98 * S, 1.18 * S, 0.08 * S, 1, L.smooth),
        matHazard
    );
    armHead.position.set(L.towerX + armLen + 0.52 * S, armY, L.towerZ + 0.35 * S);
    towerGroup.add(armHead);

    towerGroup.add(makeStrutBetween(
        'pad_umbilical_tie_rod',
        [L.towerX + 0.45 * S, towerTopY - 0.25 * S, L.towerZ + 0.35 * S],
        [L.towerX + armLen + 0.25 * S, armY + 0.25 * S, L.towerZ + 0.35 * S],
        0.09 * S, matSteel, { embed: 0.04 * S }
    ));

    const crewBridgeY = towerBaseY + L.towerH * 0.48;
    const crewBridge = markNamedPart(makeMesh(
        'pad_crew_access_bridge',
        makeRoundedBox(armLen * 0.88, 1.12 * S, 1.24 * S, 0.10 * S, 2, L.smooth),
        matSteel
    ));
    crewBridge.position.set(L.towerX + armLen * 0.44 + 0.28 * S, crewBridgeY, L.towerZ + 0.22 * S);
    towerGroup.add(crewBridge);

    // Gantry Crown Cap, Lightning Arrester Spire & Aviation Beacon
    const crownCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.towerW * 0.44, 1.45 * S, 4)));
    crownCapGeo.rotateY(Math.PI * 0.25);
    const crownCap = markNamedPart(makeMesh('pad_gantry_crown', crownCapGeo, matDarkSteel));
    crownCap.position.set(L.towerX, towerTopY + 0.72 * S, L.towerZ);
    towerGroup.add(crownCap);
    crownCapGeo.dispose();

    const spireMast = markNamedPart(makeMesh(
        'pad_lightning_spire',
        makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.16 * S, L.spireH * 0.45], [0.08 * S, L.spireH * 0.92], [0, L.spireH]
        ], 10),
        matSteel
    ));
    spireMast.position.set(L.towerX, towerTopY + 1.15 * S, L.towerZ);
    towerGroup.add(spireMast);

    const aviationBeacon = markNamedPart(makeMesh(
        'pad_aviation_beacon',
        new THREE.SphereGeometry(L.rBeacon, 10, 8),
        matGlow, false
    ));
    aviationBeacon.position.set(L.towerX, towerTopY + 1.15 * S + L.spireH + L.rBeacon * 0.65, L.towerZ);
    towerGroup.add(aviationBeacon);

    // 7. Secondary Counter-Balance Lightning Mast (+X Front Corner) & Rear Telemetry Dish
    const mastBaseY = deckTopY - 0.04 * S;
    const secMastBase = makeMesh(
        'pad_secondary_mast_base',
        makeRoundedBox(1.15 * S, 0.82 * S, 1.15 * S, 0.08 * S, 1, L.smooth),
        matDarkSteel
    );
    secMastBase.position.set(L.mastX, mastBaseY + 0.38 * S, L.mastZ);
    animGroup.add(secMastBase);

    const secMastPole = markNamedPart(makeMesh(
        'pad_secondary_lightning_mast',
        makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.18 * S, L.mastH * 0.52], [0.09 * S, L.mastH * 0.94], [0, L.mastH]
        ], 10),
        matSteel
    ));
    secMastPole.position.set(L.mastX, mastBaseY + 0.65 * S, L.mastZ);
    animGroup.add(secMastPole);

    const secBeacon = makeMesh('pad_secondary_mast_beacon', new THREE.SphereGeometry(0.18 * S, 8, 6), matGlow, false);
    secBeacon.position.set(L.mastX, mastBaseY + 0.65 * S + L.mastH + 0.12 * S, L.mastZ);
    animGroup.add(secBeacon);

    animGroup.add(makeStrutBetween(
        'pad_lightning_catenary_wire',
        [L.towerX + 0.12 * S, towerTopY + 1.2 * S + L.spireH * 0.68, L.towerZ + 0.12 * S],
        [L.mastX, mastBaseY + 0.65 * S + L.mastH * 0.82, L.mastZ],
        0.045 * S, matDarkSteel, { embed: 0.03 * S }
    ));

    // Rear Telemetry Dish Pod on +X Rear Deck (Back-3/4 Polish)
    const dishPedestal = makeMesh(
        'pad_telemetry_pedestal',
        makeRoundedBox(1.25 * S, 1.45 * S, 1.25 * S, 0.08 * S, 1, L.smooth),
        matDarkSteel
    );
    dishPedestal.position.set(wallCenterX + 0.65 * S, deckTopY + 0.68 * S, -4.65 * S);
    animGroup.add(dishPedestal);

    const dishGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.95 * S, 0.24 * S], [1.18 * S, 0.56 * S], [1.12 * S, 0.62 * S], [0, 0.16 * S]
    ], 14);
    const dishMesh = markNamedPart(makeMesh('pad_telemetry_dish', dishGeo, matPipe));
    dishMesh.position.set(wallCenterX + 0.65 * S, deckTopY + 1.62 * S, -4.65 * S);
    dishMesh.rotation.set(-0.55, 0.45, 0);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    // 8. Optional Water Deluge Suppression System (Structure Knob)
    if (hasDelugeRig) {
        const tankGeo = makeLatheProfile([
            [0, -1.65 * S], [L.rTank * 0.62, -1.52 * S], [L.rTank, -1.05 * S],
            [L.rTank, 1.05 * S], [L.rTank * 0.62, 1.52 * S], [0, 1.65 * S]
        ], 14);
        const cradleGeo = makeRoundedBox(2.45 * S, 0.72 * S, 1.45 * S, 0.08 * S, 1, L.smooth);
        for (const [ti, tz] of [[-1.65 * S], [1.65 * S]].flat().entries()) {
            const cradle = makeMesh(`pad_deluge_cradle_${ti + 1}`, cradleGeo, matDarkConcrete);
            cradle.position.set(wallCenterX + 0.85 * S, deckTopY + 0.32 * S, tz);
            animGroup.add(cradle);

            const tank = markNamedPart(makeMesh(`pad_deluge_tank_${ti + 1}`, tankGeo, matPipe));
            tank.position.set(wallCenterX + 0.85 * S, deckTopY + 1.98 * S, tz);
            animGroup.add(tank);
        }
        tankGeo.dispose(); cradleGeo.dispose();

        // Pressurized Header Manifold Pipe into Trench Aperture
        const pipePts = [
            [wallCenterX + 0.85 * S, deckTopY + 0.95 * S, -1.65 * S],
            [wallCenterX + 0.85 * S, deckTopY + 0.95 * S, 1.65 * S],
            [L.apertureW * 0.5 + 0.95 * S, deckTopY + 0.75 * S, 1.65 * S],
            [L.apertureW * 0.5 + 0.95 * S, deckTopY + 0.75 * S, -1.65 * S]
        ];
        const headerGeo = makeTaperedTube(pipePts, L.rPipe, 18, 10, { capEnds: true });
        animGroup.add(markNamedPart(makeMesh('pad_deluge_header_pipe', headerGeo, matPipe)));
        headerGeo.dispose();

        // 4 Deluge Nozzle Risers Aimed Into Exhaust Aperture
        const nozzleGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.16 * S, 0.55 * S], [0.24 * S, 0.72 * S], [0, 0.72 * S]
        ], 10);
        for (const [ni, nz] of [-1.45 * S, -0.48 * S, 0.48 * S, 1.45 * S].entries()) {
            const noz = makeMesh(`pad_deluge_nozzle_${ni + 1}`, nozzleGeo, matHazard);
            noz.position.set(L.apertureW * 0.5 + 0.45 * S, deckTopY + 0.78 * S, nz);
            noz.rotation.z = Math.PI * 0.62;
            animGroup.add(noz);
        }
        nozzleGeo.dispose();
    }

    // 9. Optional Perimeter Floodlight Pylons (Structure Knob)
    if (hasFloodlights) {
        const pylonGeo = makeRoundedBox(0.54 * S, 2.35 * S, 0.54 * S, 0.08 * S, 1, L.smooth);
        const headGeo = makeRoundedBox(0.95 * S, 0.48 * S, 0.52 * S, 0.06 * S, 1, L.smooth);
        const lensGeo = makeRoundedBox(0.76 * S, 0.30 * S, 0.14 * S, 0.04 * S, 1, L.smooth);
        const corners = [[-0.86, 0.86], [0.86, 0.86], [-0.86, -0.86], [0.86, -0.86]];
        for (const [fi, [fx, fz]] of corners.entries()) {
            const pylon = makeMesh(`pad_floodlight_pylon_${fi + 1}`, pylonGeo, matDarkSteel);
            placeOnPlinth(pylon, foundation, { xRatio: fx, zRatio: fz, margin: 0.35 * S, embed: 0.05 * S });
            animGroup.add(pylon);

            const yaw = Math.atan2(-pylon.position.x, -pylon.position.z);
            const fHead = makeMesh(`pad_floodlight_head_${fi + 1}`, headGeo, matSteel);
            fHead.position.set(pylon.position.x, pylon.position.y + 1.24 * S, pylon.position.z);
            fHead.rotation.set(0.32, yaw, 0);
            animGroup.add(fHead);

            const fLens = makeMesh(`pad_floodlight_lens_${fi + 1}`, lensGeo, matGlow, false);
            fLens.position.set(
                pylon.position.x + Math.sin(yaw) * 0.24 * S,
                pylon.position.y + 1.18 * S,
                pylon.position.z + Math.cos(yaw) * 0.24 * S
            );
            fLens.rotation.set(0.32, yaw, 0);
            animGroup.add(fLens);
        }
        pylonGeo.dispose(); headGeo.dispose(); lensGeo.dispose();
    }

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [wallCenterX, L.baseH, L.wallD * 0.5 + 0.65 * S], [0, 0, 0], {
        accepts: ['character_driver', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, deckTopY, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });
    addSocket('trench_exhaust_fx', animGroup, [0, L.baseH + 2.85 * S, 0], [0, 0, 0], {
        accepts: ['vfx_thruster', 'vfx_impact']
    });
    if (hasDelugeRig) {
        addSocket('deluge_port', animGroup, [wallCenterX + 0.85 * S, deckTopY + 1.25 * S, 2.95 * S], [0, 0, 0], {
            accepts: ['pipe_port']
        });
    }

    addAutoCollider([foundation, wallL, wallR, deckFront, deckRear], {
        name: 'col_pad_structure', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider(towerGroup, {
        name: 'col_pad_gantry_tower', type: 'box', parentNode: animGroup, layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}