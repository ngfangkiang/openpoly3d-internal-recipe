// Asset: offshore_floating_wind_turbine | Pack: green_energy | OpenPoly3D V1.0 Recipe
// Semi-submersible tri-column floating platform, yawing nacelle, and concentric tri-blade rotor.

export const meta = {
    id: 'offshore_floating_wind_turbine',
    name: 'Offshore Tri-Blade Floating Wind Turbine',
    pack: 'green_energy',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'offshore_energy'],
    sceneTags: ['wind_turbine', 'offshore', 'floating_platform', 'renewable', 'green_energy', 'machinery', 'rotor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nordic_offshore', options: ['nordic_offshore', 'ocean_teal', 'arctic_hi_vis'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLengthRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasHelideckAndCrane: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Nordic Offshore Standard', values: { colorway: 'nordic_offshore', accentColor: '', bladeLengthRatio: 1.0, hasHelideckAndCrane: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Spar Buoy Unit', values: { colorway: 'ocean_teal', accentColor: '', bladeLengthRatio: 0.85, hasHelideckAndCrane: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 15MW Deepwater Rig', values: { colorway: 'arctic_hi_vis', accentColor: '', bladeLengthRatio: 1.15, hasHelideckAndCrane: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Aviation Beacon', values: { colorway: 'nordic_offshore', accentColor: '#FF3B30', bladeLengthRatio: 1.05, hasHelideckAndCrane: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Unmanned Array', values: { colorway: 'ocean_teal', accentColor: '#00E5FF', bladeLengthRatio: 1.1, hasHelideckAndCrane: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['offshore_substation_platform', 'floating_solar_array_buoy', 'tidal_stream_generator', 'offshore_service_vessel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nordic_offshore', 'ocean_teal', 'arctic_hi_vis'], 'nordic_offshore');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLengthRatio = clamp(options.bladeLengthRatio, 0.85, 1.15, 1.0);
    const hasHelideckAndCrane = options.hasHelideckAndCrane !== undefined ? Boolean(options.hasHelideckAndCrane) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeLengthRatio, hasHelideckAndCrane, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nordic_offshore: {
            tower: '#E8EEF2', yellow: '#E8A825', hull: '#26303B', steel: '#9AA8B6',
            iron: '#39424E', tip: '#D9383A', beacon: '#FF3B30', helideck: '#2D6B4F'
        },
        ocean_teal: {
            tower: '#DDE9EE', yellow: '#F2B830', hull: '#1F3A44', steel: '#8DA4B0',
            iron: '#2F404B', tip: '#249EA0', beacon: '#00E5FF', helideck: '#245E6E'
        },
        arctic_hi_vis: {
            tower: '#F2F5F8', yellow: '#F07822', hull: '#222A35', steel: '#B4C0CC',
            iron: '#343D48', tip: '#E84A27', beacon: '#FF9E2C', helideck: '#365848'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nordic_offshore;
    const glowHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S,
        rTri: 1.12 * S,
        rHeave: 0.40 * S,
        rCol: 0.25 * S,
        colH: 0.94 * S,
        tpBotY: 0.08 * S,
        tpTopY: 1.26 * S,
        rTpBot: 0.34 * S,
        rTpTop: 0.255 * S,
        deckY: 1.06 * S,
        rDeck: 0.52 * S,
        towerBotY: 1.20 * S,
        yawY: 3.90 * S,
        rTowerBot: 0.24 * S,
        rTowerTop: 0.16 * S,
        nacelleW: 0.62 * S,
        nacelleH: 0.52 * S,
        nacelleD: 1.26 * S,
        hubLocalY: 0.29 * S,
        hubLocalZ: 0.72 * S,
        rSpinner: 0.22 * S,
        bladeLen: 1.78 * S * bladeLengthRatio,
        hasHelideckAndCrane
    });

    const matTower = makeMat('mat_wtg_tower', 'primary_surface', {
        color: pal.tower, roughness: 0.48, metalness: 0.06, microKind: 'panel_lines'
    });
    const matYellow = makeMat('mat_wtg_safety_yellow', 'secondary_trim', {
        color: pal.yellow, roughness: 0.44, metalness: 0.08
    });
    const matHull = makeMat('mat_wtg_hull_dark', 'stone_mineral', {
        color: pal.hull, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_wtg_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_wtg_dark_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matHelideck = makeMat('mat_wtg_helideck', 'secondary_trim', {
        color: pal.helideck, roughness: 0.74, metalness: 0.05
    });
    const matBlade = makeMat('mat_wtg_blade', 'primary_surface', {
        color: pal.tower, roughness: 0.34, metalness: 0.06, aoAxis: 'radial_z'
    });
    const matBladeTip = makeMat('mat_wtg_blade_tip', 'cloth_accent', {
        color: pal.tip, roughness: 0.38, metalness: 0.06, aoAxis: 'radial_z'
    });
    const matSpinner = makeMat('mat_wtg_spinner', 'primary_surface', {
        color: pal.tower, roughness: 0.36, metalness: 0.08, aoAxis: 'radial_z'
    });
    const matRotorMetal = makeMat('mat_wtg_rotor_metal', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_z'
    });
    const matBeacon = makeMat('mat_wtg_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nordic_offshore;
        const g = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_wtg_tower) matByName.mat_wtg_tower.color.set(p.tower);
        if (matByName.mat_wtg_safety_yellow) matByName.mat_wtg_safety_yellow.color.set(p.yellow);
        if (matByName.mat_wtg_hull_dark) matByName.mat_wtg_hull_dark.color.set(p.hull);
        if (matByName.mat_wtg_steel) matByName.mat_wtg_steel.color.set(p.steel);
        if (matByName.mat_wtg_dark_iron) matByName.mat_wtg_dark_iron.color.set(p.iron);
        if (matByName.mat_wtg_helideck) matByName.mat_wtg_helideck.color.set(p.helideck);
        if (matByName.mat_wtg_blade) matByName.mat_wtg_blade.color.set(p.tower);
        if (matByName.mat_wtg_blade_tip) matByName.mat_wtg_blade_tip.color.set(p.tip);
        if (matByName.mat_wtg_spinner) matByName.mat_wtg_spinner.color.set(p.tower);
        if (matByName.mat_wtg_beacon) {
            matByName.mat_wtg_beacon.color.set(g);
            setDayEmissive(matByName.mat_wtg_beacon, g, 0.28);
            setNightEmissive(matByName.mat_wtg_beacon, g, 1.55);
        }
    });

    const platformGroup = makeGroup('wtg_floating_platform');
    animGroup.add(platformGroup);

    const segLathe = lodSeg(18, 12);
    const colAngles = [Math.PI / 6, (5 * Math.PI) / 6, -Math.PI / 2];
    const colPositions = colAngles.map(a => [Math.cos(a) * L.rTri, 0, Math.sin(a) * L.rTri]);

    const heaveColGeo = makeLatheProfile([
        [0, 0],
        [L.rHeave, 0],
        [L.rHeave, 0.11 * S],
        [L.rCol * 1.06, 0.17 * S],
        [L.rCol, 0.20 * S],
        [L.rCol, 0.56 * S],
        [0, 0.56 * S]
    ], segLathe);
    const colUpperGeo = makeLatheProfile([
        [0, 0.55 * S],
        [L.rCol * 1.05, 0.55 * S],
        [L.rCol * 1.05, L.colH - 0.05 * S],
        [L.rCol * 0.88, L.colH],
        [0, L.colH]
    ], segLathe);
    const fairleadGeo = makeRoundedBox(0.14 * S, 0.12 * S, 0.16 * S, 0.022 * S, 2, 2.4);

    colPositions.forEach(([cx, , cz], idx) => {
        const lowerMesh = markNamedPart(makeMesh(`wtg_buoyancy_col_lower_${idx + 1}`, heaveColGeo, matHull));
        lowerMesh.position.set(cx, 0, cz);
        const upperMesh = makeMesh(`wtg_buoyancy_col_upper_${idx + 1}`, colUpperGeo, matYellow);
        upperMesh.position.set(cx, 0, cz);
        platformGroup.add(lowerMesh, upperMesh);

        const ang = colAngles[idx];
        const fl = makeMesh(`wtg_mooring_fairlead_${idx + 1}`, fairleadGeo, matIron);
        fl.position.set(cx + Math.cos(ang) * (L.rCol + 0.04 * S), 0.42 * S, cz + Math.sin(ang) * (L.rCol + 0.04 * S));
        fl.rotation.y = -ang + Math.PI * 0.5;
        platformGroup.add(fl);
    });
    heaveColGeo.dispose();
    colUpperGeo.dispose();
    fairleadGeo.dispose();

    const centerHeaveGeo = makeLatheProfile([
        [0, 0.02 * S],
        [L.rTpBot * 1.38, 0.02 * S],
        [L.rTpBot * 1.38, 0.14 * S],
        [L.rTpBot * 1.08, 0.24 * S],
        [0, 0.24 * S]
    ], segLathe);
    const centerHeave = markNamedPart(makeMesh('wtg_center_heave_hub', centerHeaveGeo, matHull));
    platformGroup.add(centerHeave);
    centerHeaveGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const pA = colPositions[i];
        const pB = colPositions[(i + 1) % 3];
        makeStrutBetween(
            `wtg_ring_pontoon_${i + 1}`,
            [pA[0], 0.26 * S, pA[2]],
            [pB[0], 0.26 * S, pB[2]],
            [0.095 * S, 0.095 * S],
            matHull,
            { embed: 0.08 * S, radialSeg: lodSeg(10, 8), parent: platformGroup }
        );
        makeStrutBetween(
            `wtg_radial_pontoon_${i + 1}`,
            [pA[0], 0.26 * S, pA[2]],
            [0, 0.22 * S, 0],
            [0.105 * S, 0.115 * S],
            matHull,
            { embed: 0.08 * S, radialSeg: lodSeg(10, 8), parent: platformGroup }
        );
        makeStrutBetween(
            `wtg_upper_brace_${i + 1}`,
            [pA[0], 0.80 * S, pA[2]],
            [0, 0.62 * S, 0],
            [0.055 * S, 0.062 * S],
            matSteel,
            { embed: 0.08 * S, radialSeg: lodSeg(10, 8), parent: platformGroup }
        );
    }

    const tpGeo = makeLatheProfile([
        [0, L.tpBotY],
        [L.rTpBot, L.tpBotY],
        [L.rTpBot, 0.45 * S],
        [L.rTpTop, L.tpTopY - 0.04 * S],
        [L.rTpTop * 1.06, L.tpTopY - 0.04 * S],
        [L.rTpTop * 1.06, L.tpTopY],
        [0, L.tpTopY]
    ], segLathe);
    const tpMesh = markNamedPart(makeMesh('wtg_transition_piece', tpGeo, matYellow));
    platformGroup.add(tpMesh);
    tpGeo.dispose();

    const deckGeo = makeLatheProfile([
        [0, L.deckY - 0.055 * S],
        [L.rDeck, L.deckY - 0.055 * S],
        [L.rDeck + 0.015 * S, L.deckY - 0.02 * S],
        [L.rDeck + 0.015 * S, L.deckY],
        [0, L.deckY]
    ], lodSeg(20, 14));
    const deckMesh = markNamedPart(makeMesh('wtg_service_deck', deckGeo, matIron));
    platformGroup.add(deckMesh);
    deckGeo.dispose();

    const railTopGeo = new THREE.TorusGeometry(L.rDeck - 0.02 * S, 0.012 * S, 6, lodSeg(22, 14));
    railTopGeo.rotateX(Math.PI * 0.5);
    const railTop = makeMesh('wtg_deck_handrail_top', railTopGeo, matYellow);
    railTop.position.set(0, L.deckY + 0.22 * S, 0);
    const railMid = makeMesh('wtg_deck_handrail_mid', railTopGeo, matYellow);
    railMid.position.set(0, L.deckY + 0.11 * S, 0);
    platformGroup.add(railTop, railMid);
    railTopGeo.dispose();

    const postGeo = makeRoundedBox(0.022 * S, 0.24 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    for (let p = 0; p < 6; p++) {
        const ang = (p / 6) * Math.PI * 2 + Math.PI / 6;
        const post = makeMesh(`wtg_deck_stanchion_${p + 1}`, postGeo, matYellow);
        post.position.set(Math.cos(ang) * (L.rDeck - 0.02 * S), L.deckY + 0.11 * S, Math.sin(ang) * (L.rDeck - 0.02 * S));
        platformGroup.add(post);
    }
    postGeo.dispose();

    const hatchGeo = makeRecessedPanel(0.24 * S, 0.34 * S, 0.07 * S, 0.028 * S, 0.032 * S, 0.008 * S, { upAxis: '+z' });
    const hatchMesh = markNamedPart(makeMesh('wtg_access_hatch', hatchGeo, matIron));
    hatchMesh.position.set(0, L.deckY + 0.18 * S, L.rTpTop + 0.02 * S);
    platformGroup.add(hatchMesh);
    hatchGeo.dispose();

    const matHatchDecal = makeCanvasDecal('mat_wtg_hatch_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8A825';
        ctx2d.fillRect(16, 16, w - 32, 46);
        ctx2d.fillStyle = '#181C22';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('WTG-07', w * 0.5, 39, w - 48);
        ctx2d.strokeStyle = '#E8A825';
        ctx2d.lineWidth = 10;
        for (let i = -2; i < 6; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, h - 18);
            ctx2d.lineTo(i * 44 + 26, h - 54);
            ctx2d.stroke();
        }
    }, { width: 256, height: 256, transparent: false });
    mountSurfaceDecal('wtg_hatch_decal', hatchMesh, matHatchDecal, [0.16 * S, 0.22 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.032 * S, surfaceOffset: 0.004 * S, parent: platformGroup
    });

    if (L.hasHelideckAndCrane) {
        const [hx, , hz] = colPositions[0];
        const rHeli = 0.36 * S;
        const heliGeo = makeLatheProfile([
            [0, L.colH - 0.04 * S],
            [rHeli * 0.72, L.colH - 0.04 * S],
            [rHeli, L.colH + 0.02 * S],
            [rHeli, L.colH + 0.075 * S],
            [0, L.colH + 0.075 * S]
        ], 8);
        const heliPad = markNamedPart(makeMesh('wtg_drone_helideck', heliGeo, matHelideck));
        heliPad.position.set(hx, 0, hz);
        platformGroup.add(heliPad);
        heliGeo.dispose();

        const heliRimGeo = new THREE.TorusGeometry(rHeli - 0.015 * S, 0.015 * S, 6, 16);
        heliRimGeo.rotateX(Math.PI * 0.5);
        const heliRim = makeMesh('wtg_helideck_rim', heliRimGeo, matSteel);
        heliRim.position.set(hx, L.colH + 0.08 * S, hz);
        platformGroup.add(heliRim);
        heliRimGeo.dispose();

        const matHeliDecal = makeCanvasDecal('mat_wtg_helideck_h', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.helideck;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#F2C94C';
            ctx2d.lineWidth = 18;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 138px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('H', w * 0.5, h * 0.52, w * 0.5);
        }, { width: 256, height: 256, clipCircle: true });
        mountSurfaceDecal('wtg_helideck_mark', heliPad, matHeliDecal, [rHeli * 1.65, rHeli * 1.65], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: platformGroup
        });

        const heliLightGeo = new THREE.SphereGeometry(0.028 * S, 8, 6);
        for (const a of [0.35, -1.85]) {
            const hl = makeMesh(`wtg_helideck_light_${a > 0 ? 'a' : 'b'}`, heliLightGeo, matBeacon, false);
            hl.position.set(hx + Math.cos(a) * (rHeli - 0.03 * S), L.colH + 0.095 * S, hz + Math.sin(a) * (rHeli - 0.03 * S));
            platformGroup.add(hl);
        }
        heliLightGeo.dispose();

        const craneX = -0.38 * S;
        const craneZ = 0.06 * S;
        const craneBaseGeo = makeLatheProfile([
            [0, L.deckY - 0.02 * S],
            [0.07 * S, L.deckY - 0.02 * S],
            [0.06 * S, L.deckY + 0.36 * S],
            [0, L.deckY + 0.36 * S]
        ], 10);
        const cranePost = markNamedPart(makeMesh('wtg_davit_crane_post', craneBaseGeo, matYellow));
        cranePost.position.set(craneX, 0, craneZ);
        platformGroup.add(cranePost);
        craneBaseGeo.dispose();

        makeStrutBetween(
            'wtg_davit_crane_boom',
            [craneX, L.deckY + 0.32 * S, craneZ],
            [craneX - 0.36 * S, L.deckY + 0.54 * S, craneZ + 0.14 * S],
            [0.042 * S, 0.030 * S],
            matYellow,
            { embed: 0.02 * S, radialSeg: 8, parent: platformGroup }
        );
        const winchGeo = makeRoundedBox(0.11 * S, 0.10 * S, 0.12 * S, 0.018 * S, 1, 2.5);
        const winch = makeMesh('wtg_davit_winch', winchGeo, matIron);
        winch.position.set(craneX + 0.02 * S, L.deckY + 0.24 * S, craneZ);
        platformGroup.add(winch);
        winchGeo.dispose();

        const [bx, , bz] = colPositions[1];
        for (const dx of [-0.075 * S, 0.075 * S]) {
            makeStrutBetween(
                `wtg_boat_fender_${dx > 0 ? 'l' : 'r'}`,
                [bx + dx, 0.18 * S, bz + L.rCol + 0.05 * S],
                [bx + dx, L.colH + 0.06 * S, bz + L.rCol + 0.05 * S],
                [0.024 * S, 0.024 * S],
                matYellow,
                { embed: 0.015 * S, radialSeg: 8, parent: platformGroup }
            );
        }
        makeStrutBetween(
            'wtg_boat_fender_brace',
            [bx, 0.56 * S, bz + L.rCol - 0.04 * S],
            [bx, 0.56 * S, bz + L.rCol + 0.06 * S],
            [0.028 * S, 0.028 * S],
            matIron,
            { embed: 0.02 * S, radialSeg: 8, parent: platformGroup }
        );

        const [rx, , rz] = colPositions[2];
        makeStrutBetween(
            'wtg_rear_radar_mast',
            [rx, L.colH - 0.05 * S, rz],
            [rx, L.colH + 0.44 * S, rz],
            [0.028 * S, 0.020 * S],
            matSteel,
            { embed: 0.02 * S, radialSeg: 8, parent: platformGroup }
        );
        const radomeGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.11 * S, 0.08 * S], [0.06 * S, 0.13 * S], [0, 0.14 * S]
        ], 12);
        const radome = markNamedPart(makeMesh('wtg_marine_radome', radomeGeo, matTower));
        radome.position.set(rx, L.colH + 0.42 * S, rz);
        platformGroup.add(radome);
        radomeGeo.dispose();
    }

    const towerGeo = makeLatheProfile([
        [0, L.towerBotY],
        [L.rTowerBot, L.towerBotY],
        [L.rTowerTop, L.yawY + 0.02 * S],
        [0, L.yawY + 0.02 * S]
    ], lodSeg(20, 14));
    const towerMesh = markNamedPart(makeMesh('wtg_main_tower', towerGeo, matTower));
    animGroup.add(towerMesh);
    towerGeo.dispose();

    for (const [idx, frac] of [0.34, 0.68].entries()) {
        const fy = L.towerBotY + (L.yawY - L.towerBotY) * frac;
        const fr = L.rTowerBot + (L.rTowerTop - L.rTowerBot) * frac;
        const ringGeo = new THREE.TorusGeometry(fr + 0.008 * S, 0.016 * S, 8, lodSeg(20, 14));
        ringGeo.rotateX(Math.PI * 0.5);
        const ring = makeMesh(`wtg_tower_flange_${idx + 1}`, ringGeo, matSteel);
        ring.position.set(0, fy, 0);
        animGroup.add(ring);
        ringGeo.dispose();
    }

    makeStrutBetween(
        'wtg_rear_cable_conduit',
        [0, L.tpTopY - 0.04 * S, -(L.rTowerBot + 0.018 * S)],
        [0, L.yawY - 0.06 * S, -(L.rTowerTop + 0.018 * S)],
        [0.022 * S, 0.020 * S],
        matIron,
        { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );

    const yawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewGeo = makeLatheProfile([
        [0, -0.04 * S],
        [L.rTowerTop * 1.24, -0.04 * S],
        [L.rTowerTop * 1.24, 0.07 * S],
        [L.rTowerTop * 1.12, 0.11 * S],
        [0, 0.11 * S]
    ], segLathe);
    yawPivot.add(markNamedPart(makeMesh('wtg_yaw_slew_ring', slewGeo, matSteel)));
    slewGeo.dispose();

    const nacelleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.nacelleW, L.nacelleH, L.nacelleD, 0.07 * S, 2, 2.45));
    const nacelleMesh = markNamedPart(makeMesh('wtg_nacelle_housing', nacelleGeo, matTower));
    nacelleMesh.position.set(0, L.hubLocalY, -0.14 * S);
    yawPivot.add(nacelleMesh);
    nacelleGeo.dispose();

    const roofCowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.nacelleW * 0.78, 0.12 * S, L.nacelleD * 0.68, 0.03 * S, 2, 2.5));
    const roofCowl = makeMesh('wtg_nacelle_roof_cowl', roofCowlGeo, matSteel);
    roofCowl.position.set(0, L.hubLocalY + L.nacelleH * 0.5 + 0.035 * S, -0.22 * S);
    yawPivot.add(roofCowl);
    roofCowlGeo.dispose();

    for (const sgn of [-1, 1]) {
        const louverGeo = makeRecessedPanel(0.05 * S, 0.22 * S, 0.44 * S, 0.025 * S, 0.024 * S, 0.008 * S, {
            upAxis: sgn > 0 ? '+x' : '-x'
        });
        const louver = makeMesh(`wtg_nacelle_louver_${sgn > 0 ? 'l' : 'r'}`, louverGeo, matIron);
        louver.position.set(sgn * (L.nacelleW * 0.5 + 0.008 * S), L.hubLocalY + 0.02 * S, -0.34 * S);
        yawPivot.add(louver);
        louverGeo.dispose();
    }

    const finGeo = makeRoundedBox(L.nacelleW * 0.74, 0.034 * S, 0.07 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`wtg_nacelle_radiator_fin_${f + 1}`, finGeo, matIron);
        fin.position.set(0, L.hubLocalY - 0.14 * S + f * 0.095 * S, -0.77 * S);
        yawPivot.add(fin);
    }
    finGeo.dispose();

    const matNacelleStripe = makeCanvasDecal('mat_wtg_nacelle_branding', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.yellow;
        ctx2d.fillRect(0, h * 0.18, w, h * 0.22);
        ctx2d.fillStyle = pal.hull;
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OFFSHORE 07', w * 0.5, h * 0.70, w - 24);
    }, { width: 512, height: 128 });
    mountSurfaceDecal('wtg_nacelle_badge_l', nacelleMesh, matNacelleStripe, [0.56 * S, 0.14 * S], {
        face: '+x', offsetUV: [-0.22 * S, 0.02 * S], surfaceOffset: 0.005 * S, parent: yawPivot
    });
    mountSurfaceDecal('wtg_nacelle_badge_r', nacelleMesh, matNacelleStripe, [0.56 * S, 0.14 * S], {
        face: '-x', offsetUV: [0.22 * S, 0.02 * S], surfaceOffset: 0.005 * S, parent: yawPivot
    });

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.045 * S, 0.07 * S], [0, 0.07 * S]], 10);
    const beaconBase = makeMesh('wtg_aviation_beacon_base', beaconBaseGeo, matIron);
    beaconBase.position.set(0.14 * S, L.hubLocalY + L.nacelleH * 0.5 + 0.09 * S, -0.52 * S);
    const beaconDome = markNamedPart(makeMesh('wtg_aviation_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matBeacon, false));
    beaconDome.position.set(0.14 * S, L.hubLocalY + L.nacelleH * 0.5 + 0.18 * S, -0.52 * S);
    yawPivot.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    makeStrutBetween(
        'wtg_anemometer_mast',
        [-0.16 * S, L.hubLocalY + L.nacelleH * 0.5 + 0.07 * S, -0.56 * S],
        [-0.16 * S, L.hubLocalY + L.nacelleH * 0.5 + 0.34 * S, -0.56 * S],
        [0.015 * S, 0.012 * S],
        matSteel,
        { embed: 0.015 * S, radialSeg: 8, parent: yawPivot }
    );
    const vaneGeo = makeRoundedBox(0.14 * S, 0.024 * S, 0.04 * S, 0.006 * S, 1, 2.4);
    const vane = makeMesh('wtg_anemometer_vane', vaneGeo, matYellow);
    vane.position.set(-0.16 * S, L.hubLocalY + L.nacelleH * 0.5 + 0.34 * S, -0.56 * S);
    yawPivot.add(vane);
    vaneGeo.dispose();

    const shaftCollarGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.16 * S], [0.13 * S, 0.24 * S], [0, 0.24 * S]
    ], 14);
    shaftCollarGeo.rotateX(Math.PI * 0.5);
    const shaftCollar = makeMesh('wtg_main_shaft_collar', shaftCollarGeo, matSteel);
    shaftCollar.position.set(0, L.hubLocalY, 0.46 * S);
    yawPivot.add(shaftCollar);
    shaftCollarGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', yawPivot, [0, L.hubLocalY, L.hubLocalZ], {
        role: 'turbine_rotor', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spinnerGeo = makeLatheProfile([
        [0, -0.10 * S],
        [L.rSpinner * 0.96, -0.10 * S],
        [L.rSpinner, 0.04 * S],
        [L.rSpinner * 0.86, 0.20 * S],
        [L.rSpinner * 0.52, 0.36 * S],
        [L.rSpinner * 0.18, 0.44 * S],
        [0, 0.46 * S]
    ], lodSeg(18, 12));
    spinnerGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('wtg_rotor_spinner', spinnerGeo, matSpinner)));
    spinnerGeo.dispose();

    const spinnerRingGeo = new THREE.TorusGeometry(L.rSpinner * 0.98, 0.016 * S, 8, lodSeg(18, 12));
    const spinnerRing = makeMesh('wtg_spinner_collar_ring', spinnerRingGeo, matRotorMetal);
    spinnerRing.position.set(0, 0, -0.07 * S);
    rotorPivot.add(spinnerRing);
    spinnerRingGeo.dispose();

    const splitY = L.bladeLen * 0.83;
    const bladeMainGeo = makeLoftSurface(
        [
            [0, 0.12 * S, 0],
            [0, 0.28 * S, 0.01 * S],
            [0, splitY * 0.54, 0.025 * S],
            [0, splitY, 0.03 * S]
        ],
        [
            { t: 0.0, profile: 'circle', scale: 0.076 * S },
            { t: 0.16, profile: 'airfoil', chord: 0.24 * S, thickness: 0.086 * S, twistDeg: 18 },
            { t: 0.54, profile: 'airfoil', chord: 0.195 * S, thickness: 0.054 * S, twistDeg: 9 },
            { t: 1.0, profile: 'airfoil', chord: 0.115 * S, thickness: 0.028 * S, twistDeg: 3 }
        ],
        { tubularSeg: lodSeg(14, 10), radialSeg: lodSeg(12, 8), normalHint: [0, 0, 1], binormalHint: [1, 0, 0], smoothCapNormals: true }
    );
    const bladeTipGeo = makeLoftSurface(
        [
            [0, splitY - 0.004 * S, 0.03 * S],
            [0, L.bladeLen * 0.93, 0.026 * S],
            [0, L.bladeLen, 0.016 * S]
        ],
        [
            { t: 0.0, profile: 'airfoil', chord: 0.115 * S, thickness: 0.028 * S, twistDeg: 3 },
            { t: 0.55, profile: 'airfoil', chord: 0.082 * S, thickness: 0.020 * S, twistDeg: 1 },
            { t: 1.0, profile: 'airfoil', chord: 0.036 * S, thickness: 0.011 * S, twistDeg: 0 }
        ],
        { tubularSeg: lodSeg(8, 6), radialSeg: lodSeg(12, 8), normalHint: [0, 0, 1], binormalHint: [1, 0, 0], smoothCapNormals: true }
    );
    const rootCollarGeo = makeLatheProfile([
        [0, 0.10 * S],
        [0.095 * S, 0.10 * S],
        [0.095 * S, 0.21 * S],
        [0.082 * S, 0.23 * S],
        [0, 0.23 * S]
    ], 12);

    for (let b = 0; b < 3; b++) {
        const bladeGrp = makeGroup(`wtg_blade_assembly_${b + 1}`);
        bladeGrp.rotation.z = b * ((Math.PI * 2) / 3);
        bladeGrp.add(makeMesh(`wtg_blade_root_${b + 1}`, rootCollarGeo, matRotorMetal));
        bladeGrp.add(markNamedPart(makeMesh(`wtg_blade_main_${b + 1}`, bladeMainGeo, matBlade)));
        bladeGrp.add(makeMesh(`wtg_blade_tip_${b + 1}`, bladeTipGeo, matBladeTip));
        rotorPivot.add(bladeGrp);
    }
    bladeMainGeo.dispose();
    bladeTipGeo.dispose();
    rootCollarGeo.dispose();

    const [p2x, , p2z] = colPositions[2];
    const portGeo = makeLatheProfile([[0.05 * S, 0], [0.10 * S, 0], [0.10 * S, 0.03 * S], [0.075 * S, 0.03 * S], [0.075 * S, 0.12 * S], [0.05 * S, 0.12 * S]], 12);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`wtg_subsea_port_${sgn > 0 ? 'a' : 'b'}`, portGeo, matSteel);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(p2x + sgn * (L.rCol - 0.02 * S), 0.30 * S, p2z);
        platformGroup.add(portMesh);
    }
    portGeo.dispose();

    addSocket('port_a', animGroup, [p2x + L.rCol + 0.10 * S, 0.30 * S, p2z], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [p2x - L.rCol - 0.10 * S, 0.30 * S, p2z], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', yawPivot, [0, L.hubLocalY + L.nacelleH * 0.5 + 0.10 * S, -0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(platformGroup, { name: 'col_floating_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(towerMesh, { name: 'col_tower_shaft', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(nacelleMesh, { name: 'col_nacelle_head', type: 'box', parentNode: yawPivot, layer: 'mechanism' });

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