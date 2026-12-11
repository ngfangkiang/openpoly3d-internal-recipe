// Asset: civic_clock_tower | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Height: 24–34m
export const meta = {
    id: 'civic_clock_tower',
    name: 'Grand Civic Clock Tower',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 5.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'timepiece'],
    sceneTags: ['landmark', 'clock_tower', 'tower', 'city', 'architecture', 'belfry', 'monument'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_brass', options: ['limestone_brass', 'granite_copper', 'sandstone_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.15, step: 0.03 },
        hasBelfryGallery: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Limestone & Brass Hero',
            values: { colorway: 'limestone_brass', accentColor: '', spireRatio: 1.0, hasBelfryGallery: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Town Belfry',
            values: { colorway: 'sandstone_slate', accentColor: '', spireRatio: 0.88, hasBelfryGallery: false, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Imperial Spire',
            values: { colorway: 'limestone_brass', accentColor: '', spireRatio: 1.15, hasBelfryGallery: true, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Midnight Beacon Tower',
            values: { colorway: 'granite_copper', accentColor: '#00E5FF', spireRatio: 1.03, hasBelfryGallery: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Patina Copper Observatory',
            values: { colorway: 'granite_copper', accentColor: '#FF9E2C', spireRatio: 1.09, hasBelfryGallery: true, hasFloodlights: false, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: ['civic_plaza_fountain', 'heritage_street_lamp', 'city_stone_archway', 'municipal_tram_stop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeFaceted, makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_brass', 'granite_copper', 'sandstone_slate'], 'limestone_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.88, 1.15, 1.0);
    const hasBelfryGallery = options.hasBelfryGallery !== undefined ? Boolean(options.hasBelfryGallery) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasBelfryGallery, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        limestone_brass: { stone: '#E6DEC8', dark: '#545B66', roof: '#3B6E68', brass: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C', dialBg: '#FFF6E5' },
        granite_copper: { stone: '#767E8A', dark: '#353C47', roof: '#4A8B7A', brass: '#C98A56', iron: '#2A3038', glow: '#00E5FF', dialBg: '#EEF5FB' },
        sandstone_slate: { stone: '#D4B483', dark: '#5A4A3A', roof: '#465264', brass: '#C49A45', iron: '#383E46', glow: '#FFBE42', dialBg: '#FFF3DC' }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireRatio,
        hasBelfryGallery,
        hasFloodlights,
        baseStepW: 10.4 * S,
        baseStepH: 0.50 * S,
        plinthW: 9.0 * S,
        plinthH: 1.40 * S,
        podiumW: 6.8 * S,
        podiumH: 3.60 * S,
        shaftW: 5.0 * S,
        shaftH: 10.60 * S * spireRatio,
        clockW: 5.40 * S,
        clockH: 4.60 * S,
        belfryW: 3.60 * S,
        belfryH: 3.00 * S,
        spireH: 4.20 * S * spireRatio,
        finialH: 0.90 * S,
        rDial: 1.56 * S,
        rBezel: 1.76 * S,
        rBell: 0.68 * S,
        rBeacon: 0.28 * S
    });

    const sm = roleProfile.smoothness || 2.45;
    const matStone = makeMat('mat_ct_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone' });
    const matDark = makeMat('mat_ct_dark', 'stone_mineral', { color: pal.dark, roughness: 0.88, metalness: 0.04, microKind: 'stone' });
    const matRoof = makeMat('mat_ct_roof', 'secondary_trim', { color: pal.roof, roughness: 0.56, metalness: 0.16, microKind: 'roof_tiles' });
    const matBrass = makeMat('mat_ct_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_ct_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
    const matGlow = makeMat('mat_ct_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matDial = makeCanvasDecal('mat_ct_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.47;
        ctx2d.fillStyle = pal.dialBg;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = pal.iron;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.94, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.62, 0, Math.PI * 2);
        ctx2d.stroke();

        for (let i = 0; i < 60; i++) {
            const ang = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
            const isHour = i % 5 === 0;
            const r0 = r * (isHour ? 0.82 : 0.87);
            const r1 = r * 0.92;
            ctx2d.strokeStyle = isHour ? pal.iron : '#6E7480';
            ctx2d.lineWidth = isHour ? 7 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx2d.stroke();
        }

        const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
        ctx2d.fillStyle = '#20242C';
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            const nr = r * 0.72;
            ctx2d.fillText(numerals[i], cx + Math.cos(ang) * nr, cy + Math.sin(ang) * nr, 56);
        }

        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 4;
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * (r * 0.14), cy + Math.sin(ang) * (r * 0.14));
            ctx2d.lineTo(cx + Math.cos(ang) * (r * 0.56), cy + Math.sin(ang) * (r * 0.56));
            ctx2d.stroke();
        }
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.04,
        dayEmissive: '#FFF2D6', dayEmissiveIntensity: 0.08,
        nightEmissive: '#FFE0A3', nightEmissiveIntensity: 0.90
    });

    const matPlaque = makeCanvasDecal('mat_ct_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 42px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CIVIC CLOCK TOWER', w * 0.5, h * 0.42, w - 80);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px Georgia, serif';
        ctx2d.fillText('ANNO MDCCCXCVIII', w * 0.5, h * 0.72, w - 120);
    }, {
        width: 512, height: 192, roughness: 0.42, metalness: 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ct_stone) matByName.mat_ct_stone.color.set(p.stone);
        if (matByName.mat_ct_dark) matByName.mat_ct_dark.color.set(p.dark);
        if (matByName.mat_ct_roof) matByName.mat_ct_roof.color.set(p.roof);
        if (matByName.mat_ct_brass) matByName.mat_ct_brass.color.set(p.brass);
        if (matByName.mat_ct_iron) matByName.mat_ct_iron.color.set(p.iron);
        if (matByName.mat_ct_glow) {
            matByName.mat_ct_glow.color.set(g);
            setDayEmissive(matByName.mat_ct_glow, g, 0.30);
            setNightEmissive(matByName.mat_ct_glow, g, 1.65);
        }
    });

    // ---- 1. Base Apron, Plinth & Entry Podium ----
    const baseStep = markNamedPart(makeMesh('ct_base_step', makeRoundedBox(L.baseStepW, L.baseStepH, L.baseStepW, 0.10 * S, 1, sm), matStone));
    baseStep.position.set(0, L.baseStepH * 0.5, 0);
    animGroup.add(baseStep);

    const plinthY0 = L.baseStepH - 0.04 * S;
    const plinth = markNamedPart(makeMesh('ct_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.14 * S, 2, sm), matDark));
    plinth.position.set(0, plinthY0 + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const podiumY0 = plinthY0 + L.plinthH - 0.04 * S;
    const podium = markNamedPart(makeMesh('ct_entry_podium', makeRoundedBox(L.podiumW, L.podiumH, L.podiumW, 0.14 * S, 2, sm, 0.94), matStone));
    podium.position.set(0, podiumY0 + L.podiumH * 0.5, 0);
    animGroup.add(podium);

    const podiumCornice = markNamedPart(makeMesh('ct_podium_cornice', makeRoundedBox(L.podiumW + 0.44 * S, 0.36 * S, L.podiumW + 0.44 * S, 0.08 * S, 1, sm), matDark));
    podiumCornice.position.set(0, podiumY0 + L.podiumH - 0.14 * S, 0);
    animGroup.add(podiumCornice);

    const entryPortal = markNamedPart(makeMesh('ct_entry_vestibule', makeRecessedPanel(2.50 * S, 2.35 * S, 0.72 * S, 0.28 * S, 0.48 * S, 0.05 * S), matDark));
    entryPortal.position.set(0, podiumY0 + 1.18 * S, L.podiumW * 0.5 + 0.06 * S);
    animGroup.add(entryPortal);

    const doorLeafGeo = makeRoundedBox(0.92 * S, 1.88 * S, 0.12 * S, 0.03 * S, 1, sm);
    for (const [tag, sx] of [['l', -1], ['r', 1]]) {
        const doorLeaf = makeMesh(`ct_entry_door_${tag}`, doorLeafGeo, matIron);
        doorLeaf.position.set(sx * 0.48 * S, podiumY0 + 0.96 * S, L.podiumW * 0.5 + 0.04 * S);
        animGroup.add(doorLeaf);
    }
    doorLeafGeo.dispose();

    const pediment = makeMesh('ct_entry_pediment', makeRoundedBox(2.90 * S, 0.32 * S, 0.92 * S, 0.06 * S, 1, sm), matBrass);
    pediment.position.set(0, podiumY0 + 2.46 * S, L.podiumW * 0.5 + 0.12 * S);
    animGroup.add(pediment);

    for (let si = 0; si < 2; si++) {
        const stW = (3.4 - si * 0.45) * S;
        const stD = (0.75 - si * 0.22) * S;
        const st = makeMesh(`ct_entry_step_${si + 1}`, makeRoundedBox(stW, 0.28 * S, stD, 0.04 * S, 1, sm), matStone);
        st.position.set(0, podiumY0 - 0.30 * S + si * 0.26 * S, L.podiumW * 0.5 + 0.72 * S - si * 0.16 * S);
        animGroup.add(st);
    }

    mountSurfaceDecal('ct_civic_plaque', podium, matPlaque, [2.40 * S, 0.68 * S], {
        face: '+z', offsetUV: [0, 1.14 * S], surfaceOffset: 0.025 * S, parent: animGroup
    });

    const pilGeo = makeRoundedBox(0.62 * S, L.podiumH - 0.24 * S, 0.62 * S, 0.08 * S, 1, sm);
    const bolGeo = makeRoundedBox(0.42 * S, 0.88 * S, 0.42 * S, 0.06 * S, 1, sm);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const suf = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pil = makeMesh(`ct_podium_pilaster_${suf}`, pilGeo, matDark);
            pil.position.set(sx * (L.podiumW * 0.46), podiumY0 + L.podiumH * 0.5 - 0.08 * S, sz * (L.podiumW * 0.46));
            animGroup.add(pil);
            const bol = makeMesh(`ct_plinth_bollard_${suf}`, bolGeo, matBrass);
            bol.position.set(sx * (L.plinthW * 0.44), plinthY0 + L.plinthH + 0.40 * S, sz * (L.plinthW * 0.44));
            animGroup.add(bol);
        }
    }
    pilGeo.dispose();
    bolGeo.dispose();

    // ---- 2. Tapered Main Tower Shaft & Lancet Windows ----
    const shaftY0 = podiumY0 + L.podiumH - 0.06 * S;
    const shaft = markNamedPart(makeMesh('ct_main_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.14 * S, 2, sm, 0.88)), matStone));
    shaft.position.set(0, shaftY0 + L.shaftH * 0.5, 0);
    animGroup.add(shaft);

    const bandGeo = makeRoundedBox(1, 0.26 * S, 1, 0.06 * S, 1, sm);
    for (let bi = 1; bi <= 3; bi++) {
        const t = bi / 4;
        const bw = L.shaftW * (1 - 0.12 * t) + 0.26 * S;
        const band = makeMesh(`ct_shaft_band_${bi}`, bandGeo, matDark);
        band.scale.set(bw, 1, bw);
        band.position.set(0, shaftY0 + L.shaftH * t, 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const buttressGeo = makeRoundedBox(0.46 * S, L.shaftH * 0.92, 0.46 * S, 0.07 * S, 1, sm, 0.88);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const suf = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const but = makeMesh(`ct_shaft_buttress_${suf}`, buttressGeo, matDark);
            but.position.set(sx * (L.shaftW * 0.45), shaftY0 + L.shaftH * 0.48, sz * (L.shaftW * 0.45));
            animGroup.add(but);
        }
    }
    buttressGeo.dispose();

    const lancetFrameGeo = makeRoundedBox(0.76 * S, 2.05 * S, 0.20 * S, 0.05 * S, 1, sm);
    const lancetGlowGeo = makeRoundedBox(0.42 * S, 1.65 * S, 0.08 * S, 0.03 * S, 1, sm);
    for (let li = 0; li < 2; li++) {
        const t = 0.34 + li * 0.34;
        const wy = shaftY0 + L.shaftH * t;
        const halfFace = L.shaftW * 0.5 * (1 - 0.12 * t) + 0.04 * S;
        for (const [faceTag, fx, fz, ry] of [
            ['f', 0, halfFace, 0],
            ['b', 0, -halfFace, Math.PI],
            ['l', halfFace, 0, Math.PI * 0.5],
            ['r', -halfFace, 0, -Math.PI * 0.5]
        ]) {
            const frame = makeMesh(`ct_lancet_frame_${li + 1}_${faceTag}`, lancetFrameGeo, matDark);
            frame.position.set(fx, wy, fz);
            frame.rotation.y = ry;
            animGroup.add(frame);

            const glow = makeMesh(`ct_lancet_glow_${li + 1}_${faceTag}`, lancetGlowGeo, matGlow, false);
            const push = 0.08 * S;
            glow.position.set(fx + Math.sin(ry) * push, wy, fz + Math.cos(ry) * push);
            glow.rotation.y = ry;
            animGroup.add(glow);
        }
    }
    lancetFrameGeo.dispose();
    lancetGlowGeo.dispose();

    // Asymmetric hero accent: cantilevered +X maintenance telemetry balcony & weathervane mast
    const balcY = shaftY0 + L.shaftH * 0.62;
    const balcWallX = L.shaftW * 0.5 * (1 - 0.12 * 0.62);
    const balcDeck = markNamedPart(makeMesh('ct_side_telemetry_deck', makeRoundedBox(1.15 * S, 0.22 * S, 1.85 * S, 0.05 * S, 1, sm), matIron));
    balcDeck.position.set(balcWallX + 0.50 * S, balcY, 0.35 * S);
    animGroup.add(balcDeck);

    const balcRail = makeMesh('ct_side_telemetry_rail', makeRoundedBox(1.05 * S, 0.68 * S, 0.12 * S, 0.03 * S, 1, sm), matBrass);
    balcRail.position.set(balcWallX + 0.98 * S, balcY + 0.42 * S, 0.35 * S);
    balcRail.rotation.y = Math.PI * 0.5;
    animGroup.add(balcRail);

    for (const sz of [-0.45, 0.45]) {
        const strut = makeStrutBetween(
            `ct_side_deck_strut_${sz > 0 ? 'f' : 'b'}`,
            [balcWallX - 0.05 * S, balcY - 0.85 * S, 0.35 * S + sz * S],
            [balcWallX + 0.92 * S, balcY - 0.04 * S, 0.35 * S + sz * S],
            0.09 * S, matIron, { embed: 0.06 * S, radialSeg: 8, parent: animGroup }
        );
        strut.castShadow = true;
    }

    const sideMast = makeStrutBetween(
        'ct_side_weather_mast',
        [balcWallX + 0.88 * S, balcY + 0.05 * S, 1.05 * S],
        [balcWallX + 0.88 * S, balcY + 2.65 * S, 1.05 * S],
        [0.08 * S, 0.04 * S], matBrass, { embed: 0.05 * S, radialSeg: 8, parent: animGroup }
    );
    sideMast.castShadow = true;

    const vaneFlag = makeMesh('ct_side_weather_vane', makeRoundedBox(0.68 * S, 0.24 * S, 0.06 * S, 0.02 * S, 1, sm), matBrass);
    vaneFlag.position.set(balcWallX + 1.18 * S, balcY + 2.38 * S, 1.05 * S);
    animGroup.add(vaneFlag);

    // ---- 3. Cantilevered Clock Stage & 4 Illuminated Clock Faces ----
    const clockY0 = shaftY0 + L.shaftH - 0.06 * S;
    const clockCorbel = markNamedPart(makeMesh('ct_clock_corbel', makeRoundedBox(L.clockW + 0.36 * S, 0.52 * S, L.clockW + 0.36 * S, 0.10 * S, 2, sm, 1.12), matDark));
    clockCorbel.position.set(0, clockY0 + 0.24 * S, 0);
    animGroup.add(clockCorbel);

    const clockChamber = markNamedPart(makeMesh('ct_clock_chamber', bakeConvexEdgeHighlight(makeRoundedBox(L.clockW, L.clockH, L.clockW, 0.14 * S, 2, sm)), matStone));
    clockChamber.position.set(0, clockY0 + 0.44 * S + L.clockH * 0.5, 0);
    animGroup.add(clockChamber);

    const clockCornice = markNamedPart(makeMesh('ct_clock_cornice', makeRoundedBox(L.clockW + 0.54 * S, 0.44 * S, L.clockW + 0.54 * S, 0.09 * S, 1, sm), matBrass));
    clockCornice.position.set(0, clockY0 + 0.44 * S + L.clockH - 0.08 * S, 0);
    animGroup.add(clockCornice);

    const clockCenterY = clockY0 + 0.44 * S + L.clockH * 0.5;
    const bezelGeo = makeLatheProfile([
        [0, -0.10 * S],
        [L.rBezel, -0.10 * S],
        [L.rBezel, 0.14 * S],
        [L.rBezel * 0.90, 0.22 * S],
        [L.rDial * 0.98, 0.22 * S],
        [L.rDial * 0.98, 0.06 * S],
        [0, 0.06 * S]
    ], 24);
    bezelGeo.rotateX(Math.PI * 0.5);

    const dialDrumGeo = makeLatheProfile([
        [0, -0.04 * S],
        [L.rDial, -0.04 * S],
        [L.rDial, 0.10 * S],
        [0, 0.10 * S]
    ], 24);
    dialDrumGeo.rotateX(Math.PI * 0.5);

    const hourHandGeo = makeRoundedBox(0.14 * S, L.rDial * 0.54, 0.04 * S, 0.015 * S, 1, sm);
    hourHandGeo.translate(0, L.rDial * 0.23, 0);
    const minHandGeo = makeRoundedBox(0.10 * S, L.rDial * 0.78, 0.04 * S, 0.012 * S, 1, sm);
    minHandGeo.translate(0, L.rDial * 0.35, 0);
    const bossGeo = new THREE.SphereGeometry(0.16 * S, 10, 8);

    const faceDefs = [
        ['f', 0, L.clockW * 0.5, 0],
        ['b', 0, -L.clockW * 0.5, Math.PI],
        ['l', L.clockW * 0.5, 0, Math.PI * 0.5],
        ['r', -L.clockW * 0.5, 0, -Math.PI * 0.5]
    ];
    for (const [tag, fx, fz, ry] of faceDefs) {
        const nx = Math.sin(ry);
        const nz = Math.cos(ry);

        const bezel = makeMesh(`ct_clock_bezel_${tag}`, bezelGeo, matBrass);
        bezel.position.set(fx + nx * 0.02 * S, clockCenterY, fz + nz * 0.02 * S);
        bezel.rotation.y = ry;
        animGroup.add(bezel);

        const drum = makeMesh(`ct_clock_drum_${tag}`, dialDrumGeo, matDark);
        drum.position.set(fx + nx * 0.06 * S, clockCenterY, fz + nz * 0.06 * S);
        drum.rotation.y = ry;
        animGroup.add(drum);

        const faceDir = tag === 'f' ? '+z' : tag === 'b' ? '-z' : tag === 'l' ? '+x' : '-x';
        mountSurfaceDecal(`ct_clock_face_${tag}`, drum, matDial, [L.rDial * 1.84, L.rDial * 1.84], {
            face: faceDir, shape: 'circle', surfaceOffset: 0.02 * S, parent: animGroup
        });

        const hourHand = makeMesh(`ct_clock_hour_${tag}`, hourHandGeo, matIron);
        hourHand.position.set(fx + nx * 0.21 * S, clockCenterY, fz + nz * 0.21 * S);
        hourHand.rotation.set(0, ry, Math.PI / 3);
        animGroup.add(hourHand);

        const minHand = makeMesh(`ct_clock_min_${tag}`, minHandGeo, matIron);
        minHand.position.set(fx + nx * 0.25 * S, clockCenterY, fz + nz * 0.25 * S);
        minHand.rotation.set(0, ry, -Math.PI / 3);
        animGroup.add(minHand);

        const boss = makeMesh(`ct_clock_boss_${tag}`, bossGeo, matBrass);
        boss.position.set(fx + nx * 0.24 * S, clockCenterY, fz + nz * 0.24 * S);
        animGroup.add(boss);
    }
    bezelGeo.dispose();
    dialDrumGeo.dispose();
    hourHandGeo.dispose();
    minHandGeo.dispose();
    bossGeo.dispose();

    // ---- 4. Open Lantern Belfry, Bronze Bell & Optional Gallery ----
    const belfryY0 = clockY0 + 0.44 * S + L.clockH + 0.12 * S;
    const belfryPlinth = markNamedPart(makeMesh('ct_belfry_plinth', makeRoundedBox(L.belfryW + 0.65 * S, 0.46 * S, L.belfryW + 0.65 * S, 0.08 * S, 1, sm), matDark));
    belfryPlinth.position.set(0, belfryY0 + 0.20 * S, 0);
    animGroup.add(belfryPlinth);

    const belfryPierH = L.belfryH - 0.55 * S;
    const bPierGeo = makeRoundedBox(0.56 * S, belfryPierH, 0.56 * S, 0.08 * S, 1, sm);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const suf = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bp = makeMesh(`ct_belfry_pier_${suf}`, bPierGeo, matStone);
            bp.position.set(sx * (L.belfryW * 0.42), belfryY0 + 0.36 * S + belfryPierH * 0.5, sz * (L.belfryW * 0.42));
            animGroup.add(bp);
        }
    }
    bPierGeo.dispose();

    const lintelGeo = makeRoundedBox(L.belfryW * 0.88, 0.34 * S, 0.44 * S, 0.06 * S, 1, sm);
    for (const [tag, lx, lz, ry] of [
        ['f', 0, L.belfryW * 0.42, 0],
        ['b', 0, -L.belfryW * 0.42, Math.PI],
        ['l', L.belfryW * 0.42, 0, Math.PI * 0.5],
        ['r', -L.belfryW * 0.42, 0, -Math.PI * 0.5]
    ]) {
        const lintel = makeMesh(`ct_belfry_lintel_${tag}`, lintelGeo, matBrass);
        lintel.position.set(lx, belfryY0 + L.belfryH - 0.24 * S, lz);
        lintel.rotation.y = ry;
        animGroup.add(lintel);
    }
    lintelGeo.dispose();

    const bellYoke = makeMesh('ct_bell_yoke_beam', makeRoundedBox(L.belfryW * 0.86, 0.24 * S, 0.28 * S, 0.04 * S, 1, sm), matIron);
    bellYoke.position.set(0, belfryY0 + L.belfryH - 0.52 * S, 0);
    animGroup.add(bellYoke);

    const bellGeo = makeLatheProfile([
        [0, 0],
        [L.rBell * 0.22, 0],
        [L.rBell * 0.22, 0.14 * S],
        [L.rBell, 0.14 * S],
        [L.rBell * 0.86, 0.34 * S],
        [L.rBell * 0.62, 0.82 * S],
        [L.rBell * 0.48, 1.18 * S],
        [L.rBell * 0.24, 1.38 * S],
        [0, 1.42 * S]
    ], 16);
    const bell = markNamedPart(makeMesh('ct_belfry_bronze_bell', bellGeo, matBrass));
    bell.position.set(0, belfryY0 + L.belfryH - 1.94 * S, 0);
    animGroup.add(bell);
    bellGeo.dispose();

    if (hasBelfryGallery) {
        const spireletGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.32 * S, 1.55 * S, 4)));
        spireletGeo.rotateY(Math.PI * 0.25);
        const railGeo = makeRoundedBox(L.clockW * 0.84, 0.62 * S, 0.16 * S, 0.04 * S, 1, sm);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const suf = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const sp = makeMesh(`ct_gallery_spirelet_${suf}`, spireletGeo, matBrass);
                sp.position.set(sx * (L.clockW * 0.44), belfryY0 + 0.82 * S, sz * (L.clockW * 0.44));
                animGroup.add(sp);
            }
        }
        for (const [tag, rx, rz, ry] of [
            ['f', 0, L.clockW * 0.46, 0],
            ['b', 0, -L.clockW * 0.46, Math.PI],
            ['l', L.clockW * 0.46, 0, Math.PI * 0.5],
            ['r', -L.clockW * 0.46, 0, -Math.PI * 0.5]
        ]) {
            const rail = makeMesh(`ct_gallery_rail_${tag}`, railGeo, matIron);
            rail.position.set(rx, belfryY0 + 0.34 * S, rz);
            rail.rotation.y = ry;
            animGroup.add(rail);
        }
        spireletGeo.dispose();
        railGeo.dispose();
    }

    // ---- 5. Faceted Copper Spire, Helical Brass Trim & Aviation Beacon ----
    const spireY0 = belfryY0 + L.belfryH - 0.08 * S;
    const belfryCap = markNamedPart(makeMesh('ct_belfry_cap', makeRoundedBox(L.belfryW + 0.56 * S, 0.38 * S, L.belfryW + 0.56 * S, 0.08 * S, 1, sm), matDark));
    belfryCap.position.set(0, spireY0 + 0.16 * S, 0);
    animGroup.add(belfryCap);

    const spireRoofGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.belfryW * 0.66, L.spireH, 4)));
    spireRoofGeo.rotateY(Math.PI * 0.25);
    const spireRoof = markNamedPart(makeMesh('ct_spire_roof', spireRoofGeo, matRoof));
    spireRoof.position.set(0, spireY0 + 0.30 * S + L.spireH * 0.5, 0);
    animGroup.add(spireRoof);
    spireRoofGeo.dispose();

    const ribbonGeo = wrapRibbonOnSurface(
        (y, t) => (L.belfryW * 0.46) * (1 - 0.84 * t) + 0.08 * S,
        spireY0 + 0.55 * S,
        spireY0 + 0.30 * S + L.spireH - 0.45 * S,
        { turns: 1.5, samples: 28, thickness: 0.10 * S, width: 0.24 * S, embed: 0.02 * S }
    );
    animGroup.add(markNamedPart(makeMesh('ct_spire_helical_trim', ribbonGeo, matBrass)));
    ribbonGeo.dispose();

    const apexY = spireY0 + 0.30 * S + L.spireH;
    const finialOrb = makeMesh('ct_spire_finial_orb', new THREE.SphereGeometry(0.32 * S, 12, 10), matBrass);
    finialOrb.position.set(0, apexY + 0.10 * S, 0);
    animGroup.add(finialOrb);

    const mastGeo = makeLatheProfile([
        [0, 0],
        [0.09 * S, 0],
        [0.04 * S, L.finialH],
        [0, L.finialH]
    ], 8);
    const spireMast = markNamedPart(makeMesh('ct_spire_lightning_mast', mastGeo, matIron));
    spireMast.position.set(0, apexY + 0.22 * S, 0);
    animGroup.add(spireMast);
    mastGeo.dispose();

    const beacon = markNamedPart(makeMesh('ct_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false));
    beacon.position.set(0, apexY + 0.22 * S + L.finialH + L.rBeacon * 0.72, 0);
    animGroup.add(beacon);

    // ---- 6. Optional Corner Architectural Floodlights ----
    if (hasFloodlights) {
        const postGeo = makeRoundedBox(0.52 * S, 0.82 * S, 0.52 * S, 0.07 * S, 1, sm);
        const lensGeo = new THREE.SphereGeometry(0.20 * S, 8, 6);
        for (const [fx, fz] of [[-0.82, 0.82], [0.82, 0.82], [-0.82, -0.82], [0.82, -0.82]]) {
            const tag = `${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`;
            const post = makeMesh(`ct_floodlight_${tag}`, postGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.28 * S, embed: 0.05 * S });
            animGroup.add(post);
            const lens = makeMesh(`ct_flood_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.48 * S, post.position.z);
            animGroup.add(lens);
        }
        postGeo.dispose();
        lensGeo.dispose();
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, podiumY0, L.podiumW * 0.5 + 0.85 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, apexY + 0.22 * S + L.finialH + L.rBeacon * 1.8, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([baseStep, plinth, podium], { name: 'col_ct_podium', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaft, clockChamber], { name: 'col_ct_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([belfryPlinth, spireRoof, spireMast], { name: 'col_ct_spire', type: 'box', parentNode: animGroup, layer: 'architecture' });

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