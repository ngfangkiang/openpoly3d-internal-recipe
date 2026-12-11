// Asset: fairytale_horse_carousel | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi horse ride carousel with rotating turntable, alternating bobbing steeds,
// scalloped circus tent / royal dome canopy, 512px carnival motifs, and night marquee lighting.

export const meta = {
    id: 'fairytale_horse_carousel',
    name: 'Fairytale Horse Ride Carousel',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'building_exterior', 'night_lights', 'equippable_sockets'],
    sceneTags: ['carousel', 'horse', 'merry_go_round', 'fairytale', 'carnival', 'amusement', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pastel_royal', options: ['pastel_royal', 'strawberry_cream', 'midnight_carnival'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        horseCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasTicketBoothAndLights: { type: 'boolean', group: 'structure', default: true },
        roofStyle: { type: 'select', group: 'structure', default: 'scalloped_tent', options: ['scalloped_tent', 'royal_dome'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Pastel Royal Carousel',
            values: { colorway: 'pastel_royal', accentColor: '', horseCount: 6, hasTicketBoothAndLights: true, roofStyle: 'scalloped_tent', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Cozy 4-Steed Mini',
            values: { colorway: 'strawberry_cream', accentColor: '', horseCount: 4, hasTicketBoothAndLights: false, roofStyle: 'scalloped_tent', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand 8-Steed Palace',
            values: { colorway: 'pastel_royal', accentColor: '#FF9E2C', horseCount: 8, hasTicketBoothAndLights: true, roofStyle: 'royal_dome', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Midnight Fairground Glow',
            values: { colorway: 'midnight_carnival', accentColor: '#FF9E2C', horseCount: 6, hasTicketBoothAndLights: true, roofStyle: 'royal_dome', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Strawberry Dome Pavilion',
            values: { colorway: 'strawberry_cream', accentColor: '#00E5FF', horseCount: 8, hasTicketBoothAndLights: false, roofStyle: 'royal_dome', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['candy_ferris_wheel', 'fairytale_popcorn_cart', 'carnival_ticket_booth', 'pastel_balloon_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pastel_royal', 'strawberry_cream', 'midnight_carnival'], 'pastel_royal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const horseCount = clampInt(options.horseCount, 4, 8, 6);
    const hasTicketBoothAndLights = options.hasTicketBoothAndLights !== undefined ? Boolean(options.hasTicketBoothAndLights) : true;
    const roofStyle = pick(options.roofStyle, ['scalloped_tent', 'royal_dome'], 'scalloped_tent');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, horseCount, hasTicketBoothAndLights, roofStyle, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pastel_royal: {
            primary: '#D94B6A', secondary: '#4888D8', cream: '#FFF6E5',
            stone: '#C9C4BE', wood: '#9C6B3F', brass: '#D8A648',
            horseA: '#FFF9F0', horseB: '#D8ECFF', mane: '#E6B84C',
            saddle: '#C93B4B', hoof: '#4A3A32', glow: '#FFBE42'
        },
        strawberry_cream: {
            primary: '#EE6C8A', secondary: '#6EC8B4', cream: '#FFF8EC',
            stone: '#D6CFC8', wood: '#A87448', brass: '#E0AE52',
            horseA: '#FFF8F4', horseB: '#FFE0EA', mane: '#F2A2B8',
            saddle: '#4EA898', hoof: '#5A4038', glow: '#FF9E2C'
        },
        midnight_carnival: {
            primary: '#5C3E9E', secondary: '#2A78A8', cream: '#F5ECDC',
            stone: '#7A828E', wood: '#6E4726', brass: '#D4A24C',
            horseA: '#F4F0FA', horseB: '#CDE2F5', mane: '#D4A24C',
            saddle: '#B83256', hoof: '#343844', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.pastel_royal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 2.95 * S,
        plinthH: 0.22 * S,
        rCurb: 2.34 * S,
        curbH: 0.06 * S,
        deckBaseY: 0.28 * S,
        rDeck: 2.22 * S,
        deckH: 0.16 * S,
        rColumnBase: 0.68 * S,
        rColumnMid: 0.50 * S,
        rColumnTop: 0.72 * S,
        columnH: 2.66 * S,
        rHorseRing: 1.54 * S,
        rPole: 0.036 * S,
        fasciaBotY: 2.52 * S,
        fasciaTopY: 2.94 * S,
        rFascia: 2.36 * S,
        rCanopy: 2.52 * S,
        roofPeakY: (roofStyle === 'royal_dome' ? 4.48 : 4.28) * S,
        finialTopY: (roofStyle === 'royal_dome' ? 5.02 : 4.92) * S,
        horseBaseY: 0.96 * S,
        horseCount,
        hasTicketBoothAndLights
    });

    const matStone = makeMat('mat_car_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matWood = makeMat('mat_car_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, aoAxis: 'radial_y' });
    const matPrimary = makeMat('mat_car_primary', 'cloth_accent', { color: pal.primary, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', aoAxis: 'radial_y' });
    const matSecondary = makeMat('mat_car_secondary', 'cloth_accent', { color: pal.secondary, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold', aoAxis: 'radial_y' });
    const matCream = makeMat('mat_car_cream', 'primary_surface', { color: pal.cream, roughness: 0.44, metalness: 0.04, aoAxis: 'radial_y' });
    const matBrass = makeMat('mat_car_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y' });
    const matIron = makeMat('mat_car_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84 });
    const matHorseA = makeMat('mat_car_horse_a', 'primary_surface', { color: pal.horseA, roughness: 0.40, metalness: 0.04 });
    const matHorseB = makeMat('mat_car_horse_b', 'primary_surface', { color: pal.horseB, roughness: 0.40, metalness: 0.04 });
    const matMane = makeMat('mat_car_mane', 'secondary_trim', { color: pal.mane, roughness: 0.46, metalness: 0.14 });
    const matSaddle = makeMat('mat_car_saddle', 'cloth_accent', { color: pal.saddle, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matHoof = makeMat('mat_car_hoof', 'secondary_trim', { color: pal.hoof, roughness: 0.58, metalness: 0.06 });
    const matEye = makeMat('mat_car_eye', 'glass_clear', { color: '#1E222B', roughness: 0.10, metalness: 0.18 });
    const matMirror = makeMat('mat_car_mirror', 'glass_clear', { color: '#AEE4FA', roughness: 0.12, metalness: 0.44, aoAxis: 'radial_y' });
    const matGlow = makeMat('mat_car_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pastel_royal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_car_stone) matByName.mat_car_stone.color.set(p.stone);
        if (matByName.mat_car_wood) matByName.mat_car_wood.color.set(p.wood);
        if (matByName.mat_car_primary) matByName.mat_car_primary.color.set(p.primary);
        if (matByName.mat_car_secondary) matByName.mat_car_secondary.color.set(p.secondary);
        if (matByName.mat_car_cream) matByName.mat_car_cream.color.set(p.cream);
        if (matByName.mat_car_brass) matByName.mat_car_brass.color.set(p.brass);
        if (matByName.mat_car_horse_a) matByName.mat_car_horse_a.color.set(p.horseA);
        if (matByName.mat_car_horse_b) matByName.mat_car_horse_b.color.set(p.horseB);
        if (matByName.mat_car_mane) matByName.mat_car_mane.color.set(p.mane);
        if (matByName.mat_car_saddle) matByName.mat_car_saddle.color.set(p.saddle);
        if (matByName.mat_car_hoof) matByName.mat_car_hoof.color.set(p.hoof);
        if (matByName.mat_car_glow) {
            matByName.mat_car_glow.color.set(g);
            setDayEmissive(matByName.mat_car_glow, g, 0.26);
            setNightEmissive(matByName.mat_car_glow, g, 1.55);
        }
    });

    // ---- 1. Static Plinth, Entry Stairs & Asymmetric Fairground Accents ----
    const staticBaseGroup = makeGroup('carousel_static_base');
    animGroup.add(staticBaseGroup);

    const plinthGeo = makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH - 0.03 * S],
        [L.rPlinth - 0.03 * S, L.plinthH], [0, L.plinthH]
    ], 24);
    const plinthMesh = markNamedPart(makeMesh('carousel_plinth', plinthGeo, matStone));
    staticBaseGroup.add(plinthMesh);

    const curbGeo = makeLatheProfile([
        [0, L.plinthH - 0.01 * S], [L.rCurb, L.plinthH - 0.01 * S],
        [L.rCurb, L.plinthH + L.curbH - 0.015 * S], [L.rCurb - 0.025 * S, L.plinthH + L.curbH],
        [0, L.plinthH + L.curbH]
    ], 24);
    const curbMesh = markNamedPart(makeMesh('carousel_turntable_curb', curbGeo, matCream));
    staticBaseGroup.add(curbMesh);

    const stairLow = makeMesh('carousel_entry_step_low', makeRoundedBox(1.48 * S, 0.14 * S, 0.44 * S, 0.025 * S, 2, 2.5), matStone);
    stairLow.position.set(0, 0.07 * S, L.rPlinth - 0.04 * S);
    const stairTop = makeMesh('carousel_entry_step_top', makeRoundedBox(1.36 * S, 0.14 * S, 0.36 * S, 0.025 * S, 2, 2.5), matCream);
    stairTop.position.set(0, L.plinthH + 0.05 * S, L.rCurb + 0.14 * S);
    staticBaseGroup.add(stairLow, stairTop);

    const postBaseGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.065 * S, 0.08 * S], [0.038 * S, 0.10 * S],
        [0.036 * S, 0.72 * S], [0.068 * S, 0.78 * S], [0.058 * S, 0.84 * S], [0, 0.87 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const hp = makeMesh(`carousel_entry_post_${sgn > 0 ? 'l' : 'r'}`, postBaseGeo, matBrass);
        hp.position.set(sgn * 0.76 * S, L.plinthH - 0.01 * S, L.rCurb + 0.24 * S);
        staticBaseGroup.add(hp);
    }
    postBaseGeo.dispose();

    const perimeterAngles = [-2.55, -2.05, -1.55, -1.05, 1.05, 1.55, 2.05, 2.55];
    const bollardGeo = makeLatheProfile([
        [0, 0], [0.062 * S, 0], [0.055 * S, 0.06 * S], [0.032 * S, 0.08 * S],
        [0.030 * S, 0.52 * S], [0.052 * S, 0.56 * S], [0, 0.60 * S]
    ], 10);
    const bollardPts = [];
    for (let i = 0; i < perimeterAngles.length; i++) {
        const ang = perimeterAngles[i];
        const bx = Math.sin(ang) * (L.rPlinth - 0.18 * S);
        const bz = Math.cos(ang) * (L.rPlinth - 0.18 * S);
        const bol = makeMesh(`carousel_perimeter_post_${i + 1}`, bollardGeo, matBrass);
        bol.position.set(bx, L.plinthH - 0.01 * S, bz);
        staticBaseGroup.add(bol);
        bollardPts.push([bx, L.plinthH + 0.44 * S, bz]);
    }
    bollardGeo.dispose();
    for (const [aIdx, bIdx] of [[0, 1], [1, 2], [2, 3], [4, 5], [5, 6], [6, 7]]) {
        makeStrutBetween(`carousel_fence_rail_${aIdx}_${bIdx}`, bollardPts[aIdx], bollardPts[bIdx], 0.022 * S, matPrimary, { parent: staticBaseGroup, embed: 0.02 * S });
    }

    if (L.hasTicketBoothAndLights) {
        const boothX = -1.86 * S;
        const boothZ = 1.88 * S;
        const boothGroup = makeGroup('carousel_ticket_kiosk_group');
        boothGroup.position.set(boothX, L.plinthH - 0.01 * S, boothZ);
        boothGroup.rotation.y = -0.58;
        staticBaseGroup.add(boothGroup);

        const boothBody = markNamedPart(makeMesh('carousel_ticket_kiosk', makeRoundedBox(0.76 * S, 1.24 * S, 0.62 * S, 0.04 * S, 2, 2.45, 0.94), matCream));
        boothBody.position.set(0, 0.62 * S, 0);
        boothGroup.add(boothBody);

        const boothDado = makeMesh('carousel_kiosk_dado', makeRoundedBox(0.80 * S, 0.44 * S, 0.66 * S, 0.03 * S, 2, 2.5), matPrimary);
        boothDado.position.set(0, 0.22 * S, 0);
        boothGroup.add(boothDado);

        const boothWindow = makeMesh('carousel_kiosk_window', makeRecessedPanel(0.52 * S, 0.48 * S, 0.12 * S, 0.055 * S, 0.07 * S, 0.012 * S), matBrass);
        boothWindow.position.set(0, 0.80 * S, 0.30 * S);
        boothGroup.add(boothWindow);

        const boothSill = makeMesh('carousel_kiosk_counter', makeRoundedBox(0.64 * S, 0.06 * S, 0.18 * S, 0.016 * S, 1, 2.5), matWood);
        boothSill.position.set(0, 0.54 * S, 0.36 * S);
        boothGroup.add(boothSill);

        const boothRoof = makeMesh('carousel_kiosk_roof', makeLatheProfile([
            [0, 0], [0.58 * S, 0], [0.56 * S, 0.07 * S], [0.34 * S, 0.26 * S], [0.06 * S, 0.42 * S], [0, 0.46 * S]
        ], 12), matSecondary);
        boothRoof.position.set(0, 1.22 * S, 0);
        boothGroup.add(boothRoof);

        const ticketDecalMat = makeCanvasDecal('mat_car_ticket_sign', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#2B1F3A';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E6B84C';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(16, 16, w - 32, h - 32);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 74px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('TICKETS', w * 0.5, h * 0.44, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('★ CAROUSEL ★', w * 0.5, h * 0.74, w - 64);
        }, { width: 512, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
        mountSurfaceDecal('carousel_ticket_decal', boothWindow, ticketDecalMat, [0.38 * S, 0.34 * S], { face: '+z', insideRecess: true, surfaceOffset: 0.0045 * S, parent: boothGroup });

        const lampX = 1.92 * S;
        const lampZ = 1.84 * S;
        const lampPost = markNamedPart(makeMesh('carousel_lamp_post', makeLatheProfile([
            [0, 0], [0.12 * S, 0], [0.10 * S, 0.14 * S], [0.048 * S, 0.22 * S],
            [0.036 * S, 1.56 * S], [0.068 * S, 1.62 * S], [0, 1.66 * S]
        ], 12), matIron));
        lampPost.position.set(lampX, L.plinthH - 0.01 * S, lampZ);
        const lampGlobe = makeMesh('carousel_lamp_globe', new THREE.SphereGeometry(0.14 * S, 12, 10), matGlow, false);
        lampGlobe.position.set(lampX, L.plinthH + 1.76 * S, lampZ);
        const lampCap = makeMesh('carousel_lamp_cap', makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.11 * S, 0.08 * S], [0.025 * S, 0.15 * S], [0, 0.17 * S]
        ], 12), matBrass);
        lampCap.position.set(lampX, L.plinthH + 1.87 * S, lampZ);
        staticBaseGroup.add(lampPost, lampGlobe, lampCap);
    }

    // ---- 2. Rotating Carousel Assembly (`rotor_pivot`) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.deckBaseY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const deckGeo = makeLatheProfile([
        [0, 0], [L.rDeck, 0], [L.rDeck, L.deckH - 0.02 * S],
        [L.rDeck - 0.025 * S, L.deckH], [0, L.deckH]
    ], 24);
    const deckMesh = markNamedPart(makeMesh('carousel_turntable_deck', deckGeo, matWood));
    rotorPivot.add(deckMesh);

    const deckRimGeo = new THREE.TorusGeometry(L.rDeck - 0.01 * S, 0.032 * S, 8, 28);
    deckRimGeo.rotateX(Math.PI * 0.5);
    const deckRim = makeMesh('carousel_deck_brass_rim', deckRimGeo, matBrass);
    deckRim.position.set(0, L.deckH - 0.025 * S, 0);
    rotorPivot.add(deckRim);
    deckRimGeo.dispose();

    const inlayGeo = makeRoundedBox(0.045 * S, 0.016 * S, (L.rDeck - L.rColumnBase - 0.12 * S), 0.006 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const rib = makeMesh(`carousel_deck_inlay_${i + 1}`, inlayGeo, matBrass);
        const rMid = (L.rDeck + L.rColumnBase) * 0.5;
        rib.position.set(Math.sin(ang) * rMid, L.deckH + 0.004 * S, Math.cos(ang) * rMid);
        rib.rotation.y = ang;
        rotorPivot.add(rib);
    }
    inlayGeo.dispose();

    const colGeo = makeLatheProfile([
        [0, L.deckH - 0.02 * S], [L.rColumnBase, L.deckH - 0.02 * S],
        [L.rColumnBase, L.deckH + 0.22 * S], [L.rColumnMid + 0.08 * S, L.deckH + 0.36 * S],
        [L.rColumnMid, L.deckH + 0.65 * S], [L.rColumnMid, L.columnH - 0.42 * S],
        [L.rColumnTop - 0.06 * S, L.columnH - 0.20 * S], [L.rColumnTop, L.columnH - 0.08 * S],
        [L.rColumnTop, L.columnH], [0, L.columnH]
    ], 16);
    const colMesh = markNamedPart(makeMesh('carousel_center_column', colGeo, matCream));
    rotorPivot.add(colMesh);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.columnH - L.deckH - 0.48 * S, 0.095 * S, 0.02 * S, 1, 2.5));
    const mirrorGeo = makeRoundedBox(0.28 * S, 1.32 * S, 0.032 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const pil = makeMesh(`carousel_col_pilaster_${i + 1}`, pilasterGeo, matBrass);
        pil.position.set(Math.sin(ang) * (L.rColumnMid + 0.02 * S), L.deckH + (L.columnH - L.deckH) * 0.5, Math.cos(ang) * (L.rColumnMid + 0.02 * S));
        pil.rotation.y = ang;
        rotorPivot.add(pil);

        const mAng = ang + Math.PI / 6;
        const mir = makeMesh(`carousel_col_mirror_${i + 1}`, mirrorGeo, matMirror);
        mir.position.set(Math.sin(mAng) * (L.rColumnMid + 0.012 * S), L.deckH + 1.24 * S, Math.cos(mAng) * (L.rColumnMid + 0.012 * S));
        mir.rotation.y = mAng;
        rotorPivot.add(mir);
    }
    pilasterGeo.dispose();
    mirrorGeo.dispose();

    // ---- 3. Upper Canopy, Fascia Rounding Board, Roof & Carnival Motifs ----
    const fasciaGeo = makeLatheProfile([
        [0, L.fasciaBotY], [L.rFascia, L.fasciaBotY],
        [L.rFascia + 0.04 * S, L.fasciaBotY + 0.06 * S],
        [L.rFascia, L.fasciaBotY + 0.08 * S],
        [L.rFascia, L.fasciaTopY - 0.08 * S],
        [L.rFascia + 0.06 * S, L.fasciaTopY - 0.04 * S],
        [L.rFascia + 0.06 * S, L.fasciaTopY], [0, L.fasciaTopY]
    ], 24);
    const fasciaMesh = markNamedPart(makeMesh('carousel_canopy_fascia', fasciaGeo, matCream));
    rotorPivot.add(fasciaMesh);

    const scallopGeo = makeRoundedBox(0.36 * S, 0.24 * S, 0.075 * S, 0.055 * S, 2, 2.35);
    for (let i = 0; i < 16; i++) {
        const ang = (i / 16) * Math.PI * 2;
        const sc = makeMesh(`carousel_scallop_${i + 1}`, scallopGeo, i % 2 === 0 ? matPrimary : matSecondary);
        sc.position.set(Math.sin(ang) * (L.rFascia + 0.01 * S), L.fasciaBotY - 0.06 * S, Math.cos(ang) * (L.rFascia + 0.01 * S));
        sc.rotation.y = ang;
        rotorPivot.add(sc);
    }
    scallopGeo.dispose();

    const crestMat = makeCanvasDecal('mat_car_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.primary, primaryColor: '#FFF6E5', accentColor: pal.brass });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.20, clipCircle: true });
    for (const [ci, face] of [[1, '+z'], [2, '-z'], [3, '+x'], [4, '-x']]) {
        mountSurfaceDecal(`carousel_fascia_crest_${ci}`, fasciaMesh, crestMat, [0.34 * S, 0.34 * S], {
            face, shape: 'circle', surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: rotorPivot
        });
    }

    if (roofStyle === 'scalloped_tent') {
        const tentPts = [[0, L.fasciaTopY - 0.02 * S], [L.rCanopy, L.fasciaTopY - 0.02 * S]];
        const segs = 10;
        for (let k = 0; k <= segs; k++) {
            const t = k / segs;
            const rr = L.rCanopy * (1 - t) + 0.16 * S * t;
            const sag = Math.sin(t * Math.PI) * 0.26 * S;
            const yy = L.fasciaTopY + t * (L.roofPeakY - L.fasciaTopY) - sag;
            tentPts.push([rr, yy]);
        }
        tentPts.push([0, L.roofPeakY + 0.04 * S]);
        const tentGeo = makeLatheProfile(tentPts, 24);
        const tentMesh = markNamedPart(makeMesh('carousel_tent_roof', tentGeo, matPrimary));
        rotorPivot.add(tentMesh);

        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            const ribPts = [];
            for (let k = 0; k <= 6; k++) {
                const t = k / 6;
                const rr = (L.rCanopy - 0.02 * S) * (1 - t) + 0.16 * S * t;
                const sag = Math.sin(t * Math.PI) * 0.26 * S;
                const yy = L.fasciaTopY + t * (L.roofPeakY - L.fasciaTopY) - sag + 0.02 * S;
                ribPts.push([Math.sin(ang) * rr, yy, Math.cos(ang) * rr]);
            }
            const ribGeo = makeTaperedTube(ribPts, [0.055 * S, 0.042 * S, 0.028 * S], 10, 6);
            rotorPivot.add(makeMesh(`carousel_tent_rib_${i + 1}`, ribGeo, i % 2 === 0 ? matCream : matBrass));
        }

        const spire = markNamedPart(makeMesh('carousel_roof_spire', makeLatheProfile([
            [0, L.roofPeakY - 0.04 * S], [0.24 * S, L.roofPeakY - 0.04 * S],
            [0.18 * S, L.roofPeakY + 0.12 * S], [0.05 * S, L.roofPeakY + 0.24 * S],
            [0.032 * S, L.finialTopY - 0.08 * S], [0.095 * S, L.finialTopY - 0.02 * S], [0, L.finialTopY]
        ], 14), matBrass));
        rotorPivot.add(spire);

        const flagGeo = makeSubdividedSheet(0.62 * S, 0.24 * S, 0.022 * S, { segX: 6, segY: 2, bottomWidthRatio: 0.72, curveZ: 0.06 * S, centered: false });
        flagGeo.rotateZ(-Math.PI * 0.5);
        const flagMesh = makeMesh('carousel_pennant_flag', flagGeo, matSecondary);
        flagMesh.position.set(0.02 * S, L.finialTopY - 0.20 * S, 0);
        rotorPivot.add(flagMesh);
    } else {
        const domeGeo = makeLatheProfile([
            [0, L.fasciaTopY - 0.02 * S], [L.rCanopy, L.fasciaTopY - 0.02 * S],
            [L.rCanopy - 0.08 * S, L.fasciaTopY + 0.24 * S],
            [L.rCanopy * 0.78, L.fasciaTopY + 0.62 * S],
            [L.rCanopy * 0.48, L.fasciaTopY + 0.98 * S],
            [0.54 * S, L.fasciaTopY + 1.18 * S], [0, L.fasciaTopY + 1.22 * S]
        ], 24);
        const domeMesh = markNamedPart(makeMesh('carousel_royal_dome', domeGeo, matSecondary));
        rotorPivot.add(domeMesh);

        const cupolaY = L.fasciaTopY + 1.18 * S;
        const cupolaCap = makeMesh('carousel_cupola_crown', makeLatheProfile([
            [0, cupolaY + 0.34 * S], [0.56 * S, cupolaY + 0.34 * S],
            [0.44 * S, cupolaY + 0.56 * S], [0.16 * S, cupolaY + 0.72 * S],
            [0.12 * S, cupolaY + 0.86 * S], [0, L.finialTopY]
        ], 16), matBrass);
        const cupolaGlow = makeMesh('carousel_cupola_lantern', makeLatheProfile([
            [0, cupolaY], [0.34 * S, cupolaY], [0.34 * S, cupolaY + 0.36 * S], [0, cupolaY + 0.36 * S]
        ], 12), matGlow, false);
        rotorPivot.add(cupolaCap, cupolaGlow);

        const cupPostGeo = makeRoundedBox(0.055 * S, 0.38 * S, 0.055 * S, 0.012 * S, 1, 2.5);
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const cp = makeMesh(`carousel_cupola_post_${i + 1}`, cupPostGeo, matCream);
            cp.position.set(Math.sin(ang) * 0.44 * S, cupolaY + 0.18 * S, Math.cos(ang) * 0.44 * S);
            rotorPivot.add(cp);
        }
        cupPostGeo.dispose();
    }

    if (L.hasTicketBoothAndLights) {
        const bulbGeo = new THREE.SphereGeometry(0.052 * S, 8, 6);
        const sockGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.036 * S, 0.04 * S], [0, 0.04 * S]], 8);
        for (let i = 0; i < 16; i++) {
            const ang = (i / 16) * Math.PI * 2 + Math.PI / 16;
            const bx = Math.sin(ang) * (L.rFascia + 0.055 * S);
            const bz = Math.cos(ang) * (L.rFascia + 0.055 * S);
            const bulb = makeMesh(`carousel_marquee_bulb_${i + 1}`, bulbGeo, matGlow, false);
            bulb.position.set(bx, L.fasciaTopY - 0.04 * S, bz);
            const sock = makeMesh(`carousel_marquee_sock_${i + 1}`, sockGeo, matBrass);
            sock.position.set(bx, L.fasciaTopY - 0.01 * S, bz);
            rotorPivot.add(bulb, sock);
        }
        bulbGeo.dispose();
        sockGeo.dispose();
    }

    // ---- 4. Alternating Prismatic Bobbing Pivots + Sculpted Carousel Horses ----
    const floatOddPivot = markNamedPart(mountPivotAtLocal('float_odd_pivot', rotorPivot, [0, 0, 0], {
        role: 'prismatic_bob', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.14 * S, 0.14 * S] },
        idleMotion: { bobAmpMeters: 0.12 * S, bobHz: 0.55 }
    }));
    const floatOddHost = makeOffsetGroup(floatOddPivot, 'float_odd_offset', { rot: [0, 0, 0], pos: [0, -0.06 * S, 0] });

    const floatEvenPivot = markNamedPart(mountPivotAtLocal('float_even_pivot', rotorPivot, [0, 0, 0], {
        role: 'prismatic_bob', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.14 * S, 0.14 * S] },
        idleMotion: { bobAmpMeters: 0.12 * S, bobHz: 0.55 }
    }));
    const floatEvenHost = makeOffsetGroup(floatEvenPivot, 'float_even_offset', { rot: [0, 0, 0], pos: [0, 0.10 * S, 0] });

    const poleGeo = makeLatheProfile([
        [0, L.deckH - 0.04 * S], [0.075 * S, L.deckH - 0.04 * S],
        [0.062 * S, L.deckH + 0.06 * S], [L.rPole, L.deckH + 0.10 * S],
        [L.rPole, L.fasciaBotY - 0.06 * S], [0.065 * S, L.fasciaBotY],
        [0.075 * S, L.fasciaBotY + 0.08 * S], [0, L.fasciaBotY + 0.08 * S]
    ], 10);

    // Reusable sculpted vinyl horse geometries (local +Z = horse forward, Y=0 = barrel center)
    const horseTorsoGeo = makeLatheProfile([
        [0, -0.44 * S], [0.16 * S, -0.40 * S], [0.22 * S, -0.24 * S],
        [0.19 * S, 0.0], [0.23 * S, 0.24 * S], [0.17 * S, 0.40 * S], [0, 0.44 * S]
    ], 12, [0.84, 1.0, 1.0]);
    horseTorsoGeo.rotateX(Math.PI * 0.5);

    const horseNeckGeo = makeTaperedTube([
        [0, 0.04 * S, 0.26 * S], [0, 0.24 * S, 0.36 * S], [0, 0.44 * S, 0.44 * S]
    ], [0.145 * S, 0.115 * S, 0.095 * S], 8, 8);

    const horseHeadGeo = makeLatheProfile([
        [0, -0.14 * S], [0.105 * S, -0.11 * S], [0.115 * S, 0.0],
        [0.082 * S, 0.14 * S], [0.065 * S, 0.24 * S], [0, 0.27 * S]
    ], 10, [0.88, 1.0, 1.0]);
    horseHeadGeo.rotateX(Math.PI * 0.5 + 0.36);

    const horseEarGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.024 * S, 0.065 * S], [0, 0.11 * S]
    ], 8);
    const horseEyeGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);

    const horseManeGeo = makeTaperedTube([
        [0, 0.54 * S, 0.44 * S], [0, 0.40 * S, 0.32 * S], [0, 0.24 * S, 0.22 * S], [0, 0.14 * S, 0.14 * S]
    ], [0.042 * S, 0.056 * S, 0.048 * S, 0.028 * S], 8, 6, { profile: 'ribbon', aspect: 1.5, normalHint: [0, 0, -1] });

    const horseTailGeo = makeTaperedTube([
        [0, 0.06 * S, -0.38 * S], [0, -0.02 * S, -0.56 * S], [0, -0.22 * S, -0.64 * S], [0, -0.38 * S, -0.56 * S]
    ], [0.048 * S, 0.068 * S, 0.055 * S, 0.022 * S], 8, 6);

    const saddleBlanketGeo = makeRoundedBox(0.38 * S, 0.22 * S, 0.34 * S, 0.05 * S, 2, 2.35);
    const saddleSeatGeo = makeRoundedBox(0.30 * S, 0.10 * S, 0.26 * S, 0.035 * S, 2, 2.4);

    const frontLegGeo = makeTaperedTube([
        [0, -0.06 * S, 0.24 * S], [0, -0.24 * S, 0.36 * S], [0, -0.34 * S, 0.22 * S]
    ], [0.062 * S, 0.046 * S, 0.036 * S], 6, 6);
    const rearLegGeo = makeTaperedTube([
        [0, -0.06 * S, -0.24 * S], [0, -0.26 * S, -0.36 * S], [0, -0.46 * S, -0.46 * S]
    ], [0.066 * S, 0.048 * S, 0.038 * S], 6, 6);
    const hoofGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.040 * S, 0.055 * S], [0, 0.06 * S]], 8);

    for (let i = 0; i < L.horseCount; i++) {
        const theta = (i / L.horseCount) * Math.PI * 2 + Math.PI / 2;
        const hx = Math.cos(theta) * L.rHorseRing;
        const hz = Math.sin(theta) * L.rHorseRing;

        const pole = makeMesh(`carousel_pole_${i + 1}`, poleGeo, matBrass);
        pole.position.set(hx, 0, hz);
        rotorPivot.add(pole);

        const isEven = i % 2 === 0;
        const host = isEven ? floatEvenHost : floatOddHost;
        const horseGroup = makeGroup(`carousel_horse_${i + 1}`);
        horseGroup.position.set(hx, L.horseBaseY, hz);
        horseGroup.rotation.y = -theta;
        host.add(horseGroup);

        const coatMat = isEven ? matHorseA : matHorseB;
        const torso = makeMesh(`horse_${i + 1}_torso`, horseTorsoGeo, coatMat);
        if (i === 0) markNamedPart(torso);
        const neck = makeMesh(`horse_${i + 1}_neck`, horseNeckGeo, coatMat);
        const head = makeMesh(`horse_${i + 1}_head`, horseHeadGeo, coatMat);
        head.position.set(0, 0.45 * S, 0.49 * S);
        const mane = makeMesh(`horse_${i + 1}_mane`, horseManeGeo, matMane);
        const tail = makeMesh(`horse_${i + 1}_tail`, horseTailGeo, matMane);
        const blanket = makeMesh(`horse_${i + 1}_blanket`, saddleBlanketGeo, isEven ? matPrimary : matSecondary);
        blanket.position.set(0, 0.09 * S, -0.02 * S);
        const saddle = makeMesh(`horse_${i + 1}_saddle`, saddleSeatGeo, matSaddle);
        saddle.position.set(0, 0.19 * S, -0.02 * S);
        horseGroup.add(torso, neck, head, mane, tail, blanket, saddle);

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const ear = makeMesh(`horse_${i + 1}_ear_${sideTag}`, horseEarGeo, coatMat);
            ear.position.set(sgn * 0.055 * S, 0.56 * S, 0.44 * S);
            ear.rotation.set(0.18, 0, -sgn * 0.24);
            const eye = makeMesh(`horse_${i + 1}_eye_${sideTag}`, horseEyeGeo, matEye);
            eye.position.set(sgn * 0.088 * S, 0.48 * S, 0.55 * S);

            const fLeg = makeMesh(`horse_${i + 1}_front_leg_${sideTag}`, frontLegGeo, coatMat);
            fLeg.position.set(sgn * 0.105 * S, 0, 0);
            const fHoof = makeMesh(`horse_${i + 1}_front_hoof_${sideTag}`, hoofGeo, matHoof);
            fHoof.position.set(sgn * 0.105 * S, -0.37 * S, 0.21 * S);

            const rLeg = makeMesh(`horse_${i + 1}_rear_leg_${sideTag}`, rearLegGeo, coatMat);
            rLeg.position.set(sgn * 0.105 * S, 0, 0);
            const rHoof = makeMesh(`horse_${i + 1}_rear_hoof_${sideTag}`, hoofGeo, matHoof);
            rHoof.position.set(sgn * 0.105 * S, -0.50 * S, -0.47 * S);

            horseGroup.add(ear, eye, fLeg, fHoof, rLeg, rHoof);
        }

        addSocket(`seat_point_${i + 1}`, horseGroup, [0, 0.24 * S, -0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });
    }

    poleGeo.dispose();
    horseTorsoGeo.dispose();
    horseNeckGeo.dispose();
    horseHeadGeo.dispose();
    horseEarGeo.dispose();
    horseEyeGeo.dispose();
    horseManeGeo.dispose();
    horseTailGeo.dispose();
    saddleBlanketGeo.dispose();
    saddleSeatGeo.dispose();
    frontLegGeo.dispose();
    rearLegGeo.dispose();
    hoofGeo.dispose();

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.22 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', rotorPivot, [0, L.finialTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(staticBaseGroup, { name: 'col_carousel_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([deckMesh, colMesh], { name: 'col_carousel_rotor', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });
    addAutoCollider(fasciaMesh, { name: 'col_carousel_canopy', type: 'box', parentNode: rotorPivot, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}