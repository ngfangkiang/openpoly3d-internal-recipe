// Asset: amusement_park_carousel | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Rotary vinyl_chibi amusement park carousel with sculpted steeds, scalloped tent canopy,
// festoon lighting, entry stairs, and asymmetric ticket podium + carnival lamppost.

export const meta = {
    id: 'amusement_park_carousel',
    name: 'Amusement Park Carousel',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_ride', 'night_lights', 'rider_mounts', 'equippable_sockets'],
    sceneTags: ['carousel', 'amusement_park', 'fairground', 'carnival', 'ride', 'pavilion', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_carnival', options: ['royal_carnival', 'pastel_fairytale', 'midnight_circus'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mountCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasPennantsAndBunting: { type: 'boolean', group: 'structure', default: true },
        canopyHeight: { type: 'number', group: 'proportion', default: 1.65, min: 1.25, max: 2.05, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Carnival Carousel',
            values: { colorway: 'royal_carnival', accentColor: '', mountCount: 6, hasPennantsAndBunting: true, canopyHeight: 1.65, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mini Fairytale Ride',
            values: { colorway: 'pastel_fairytale', accentColor: '', mountCount: 4, hasPennantsAndBunting: false, canopyHeight: 1.25, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Festival Pavilion',
            values: { colorway: 'royal_carnival', accentColor: '', mountCount: 8, hasPennantsAndBunting: true, canopyHeight: 2.05, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Starlight Midnight Circus',
            values: { colorway: 'midnight_circus', accentColor: '#FF9E2C', mountCount: 6, hasPennantsAndBunting: true, canopyHeight: 1.85, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Pastel Quartet Canopy',
            values: { colorway: 'pastel_fairytale', accentColor: '#FF3B6B', mountCount: 4, hasPennantsAndBunting: true, canopyHeight: 1.65, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['candy_ticket_booth', 'carnival_ferris_wheel', 'fairytale_popcorn_cart', 'festive_archway_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        inferWorldTerrainRoleProfile, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_carnival', 'pastel_fairytale', 'midnight_circus'], 'royal_carnival');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mountCount = clampInt(options.mountCount, 4, 8, 6);
    const hasPennantsAndBunting = options.hasPennantsAndBunting !== undefined ? Boolean(options.hasPennantsAndBunting) : true;
    const canopyHeight = clamp(options.canopyHeight, 1.25, 2.05, 1.65);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, mountCount, hasPennantsAndBunting, canopyHeight, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_carnival: {
            primary: '#C93B4B', cream: '#FFF6E5', horseAlt: '#2F6FD6',
            wood: '#9C6B3F', stone: '#8B8782', brass: '#D4A24C', glow: '#FF9E2C'
        },
        pastel_fairytale: {
            primary: '#4FB8B0', cream: '#FFF7EC', horseAlt: '#F285A2',
            wood: '#B07D50', stone: '#9B9590', brass: '#DFB35C', glow: '#FFD166'
        },
        midnight_circus: {
            primary: '#2A4B8D', cream: '#F9F0DC', horseAlt: '#A8324A',
            wood: '#6E4726', stone: '#68707C', brass: '#D8A84E', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_carnival;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        mountCount,
        plinthH: 0.24 * S,
        rPlinth: 3.35 * S,
        rCollar: 2.74 * S,
        collarH: 0.14 * S,
        rDeck: 2.58 * S,
        deckH: 0.18 * S,
        deckBaseY: 0.26 * S,
        rTrack: 1.78 * S,
        rColumn: 0.62 * S,
        poleH: 2.68 * S,
        rPole: 0.038 * S,
        fasciaH: 0.42 * S,
        rCanopy: 2.86 * S,
        canopyH: canopyHeight * S,
        finialH: 0.88 * S,
        rBulb: 0.055 * S
    });

    const matStone = makeMat('mat_car_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02
    });
    const matWood = makeMat('mat_car_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03, aoAxis: 'radial_y'
    });
    const matPrimary = makeMat('mat_car_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.46, metalness: 0.04, microKind: 'cloth_fold', aoAxis: 'radial_y'
    });
    const matCream = makeMat('mat_car_cream', 'secondary_trim', {
        color: pal.cream, roughness: 0.42, metalness: 0.04, aoAxis: 'radial_y'
    });
    const matHorseAlt = makeMat('mat_car_horse_alt', 'cloth_accent', {
        color: pal.horseAlt, roughness: 0.44, metalness: 0.04, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_car_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matIron = makeMat('mat_car_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82
    });
    const matGrass = makeMat('mat_car_grass', 'primary_surface', {
        color: '#56A846', roughness: 0.84, metalness: 0.02
    });
    const matEye = makeMat('mat_car_eye', 'glass_clear', {
        color: '#1E222B', roughness: 0.10, metalness: 0.14
    });
    const matGlow = makeMat('mat_car_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_carnival;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_car_primary) matByName.mat_car_primary.color.set(p.primary);
        if (matByName.mat_car_cream) matByName.mat_car_cream.color.set(p.cream);
        if (matByName.mat_car_horse_alt) matByName.mat_car_horse_alt.color.set(p.horseAlt);
        if (matByName.mat_car_wood) matByName.mat_car_wood.color.set(p.wood);
        if (matByName.mat_car_stone) matByName.mat_car_stone.color.set(p.stone);
        if (matByName.mat_car_brass) matByName.mat_car_brass.color.set(p.brass);
        if (matByName.mat_car_glow) {
            matByName.mat_car_glow.color.set(g);
            setDayEmissive(matByName.mat_car_glow, g, 0.20);
            setNightEmissive(matByName.mat_car_glow, g, 1.55);
        }
    });

    // ---- 1. Stationary Plinth, Entry Stairs & Asymmetric Fairground Props (animGroup) ----
    const segRound = lodSeg(28, 16);
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth + 0.04 * S, L.plinthH * 0.25],
        [L.rPlinth, L.plinthH * 0.85],
        [L.rPlinth - 0.06 * S, L.plinthH],
        [0, L.plinthH]
    ], segRound);
    const plinthMesh = markNamedPart(makeMesh('carousel_plinth', plinthGeo, matStone));
    animGroup.add(plinthMesh);

    const collarGeo = makeLatheProfile([
        [0, L.plinthH - 0.015 * S],
        [L.rCollar + 0.05 * S, L.plinthH - 0.015 * S],
        [L.rCollar + 0.03 * S, L.plinthH + L.collarH * 0.72],
        [L.rCollar - 0.02 * S, L.plinthH + L.collarH],
        [0, L.plinthH + L.collarH]
    ], segRound);
    const collarMesh = markNamedPart(makeMesh('carousel_base_collar', collarGeo, matCream));
    animGroup.add(collarMesh);

    // Front Entry Steps (+Z, outside rotating turntable sweep)
    const step1 = makeMesh('entry_step_lower', bakeConvexEdgeHighlight(makeRoundedBox(1.56 * S, 0.14 * S, 0.44 * S, 0.03 * S, 2, 2.4)), matWood);
    step1.position.set(0, L.plinthH + 0.05 * S, L.rCollar + 0.26 * S);
    const step2 = makeMesh('entry_step_upper', bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, 0.14 * S, 0.34 * S, 0.03 * S, 2, 2.4)), matPrimary);
    step2.position.set(0, L.plinthH + 0.16 * S, L.rCollar + 0.06 * S);
    animGroup.add(step1, step2);

    // Entry Brass Lamp Posts flanking stairs
    const postGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.10 * S], [0.065 * S, 0.18 * S],
        [0.052 * S, 0.86 * S], [0.088 * S, 0.94 * S], [0.06 * S, 1.02 * S], [0, 1.02 * S]
    ], lodSeg(12, 8));
    const globeGeo = makeSmoothBlob(0.115 * S, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.0 });
    for (const sgn of [-1, 1]) {
        const px = sgn * 0.86 * S;
        const pz = L.rCollar + 0.22 * S;
        const post = makeMesh(`entry_newel_${sgn > 0 ? 'l' : 'r'}`, postGeo, matBrass);
        post.position.set(px, L.plinthH - 0.015 * S, pz);
        const globe = makeMesh(`entry_lamp_globe_${sgn > 0 ? 'l' : 'r'}`, globeGeo, matGlow, false);
        globe.position.set(px, L.plinthH + 1.08 * S, pz);
        animGroup.add(post, globe);
    }
    postGeo.dispose();
    globeGeo.dispose();

    // Hero Asymmetry 1: Front-Right Ticket Podium & Signboard (strictly clamped on plinth, outside rCollar)
    const podAng = -0.62;
    const podDist = L.rCollar + 0.34 * S;
    const podX = Math.sin(podAng) * podDist;
    const podZ = Math.cos(podAng) * podDist;
    const podiumGroup = markNamedPart(makeGroup('ticket_podium_group'));
    podiumGroup.position.set(podX, L.plinthH - 0.015 * S, podZ);
    podiumGroup.rotation.y = podAng;
    animGroup.add(podiumGroup);

    const podBody = makeMesh('ticket_podium_body', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.96 * S, 0.44 * S, 0.04 * S, 2, 2.4, 0.92)), matPrimary);
    podBody.position.set(0, 0.48 * S, 0);
    const podCounter = makeMesh('ticket_podium_counter', bakeConvexEdgeHighlight(makeRoundedBox(0.78 * S, 0.09 * S, 0.54 * S, 0.025 * S, 2, 2.4)), matWood);
    podCounter.position.set(0, 0.98 * S, 0);
    const podTrim = makeMesh('ticket_podium_trim', makeRoundedBox(0.72 * S, 0.14 * S, 0.48 * S, 0.025 * S, 1, 2.5), matBrass);
    podTrim.position.set(0, 0.09 * S, 0);
    podiumGroup.add(podBody, podCounter, podTrim);

    const signBoard = markNamedPart(makeMesh('ticket_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.36 * S, 0.07 * S, 0.02 * S, 2, 2.4)), matCream));
    signBoard.position.set(0, 1.52 * S, 0);
    podiumGroup.add(signBoard);
    for (const sx of [-0.26 * S, 0.26 * S]) {
        makeStrutBetween(`ticket_sign_post_${sx > 0 ? 'l' : 'r'}`, [sx, 0.98 * S, 0], [sx, 1.38 * S, 0], 0.024 * S, matBrass, { parent: podiumGroup, embed: 0.025 * S });
    }

    const ticketDecalMat = makeCanvasDecal('mat_car_ticket_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.cream;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.primary;
        ctx2d.font = 'bold 74px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAROUSEL', w * 0.5, h * 0.38, w * 0.84);
        ctx2d.fillStyle = '#3A281A';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.fillText('TICKETS', w * 0.5, h * 0.72, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.12 });
    mountSurfaceDecal('ticket_sign_face', signBoard, ticketDecalMat, [0.68 * S, 0.28 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: podiumGroup });

    // Hero Asymmetry 2: Front-Left Carnival Lamppost + Flower Planter (clamped on plinth)
    const lampAng = 0.66;
    const lampDist = L.rCollar + 0.34 * S;
    const lampX = Math.sin(lampAng) * lampDist;
    const lampZ = Math.cos(lampAng) * lampDist;
    const lampGroup = markNamedPart(makeGroup('carnival_lamppost_group'));
    lampGroup.position.set(lampX, L.plinthH - 0.015 * S, lampZ);
    lampGroup.rotation.y = lampAng;
    animGroup.add(lampGroup);

    const tallPoleGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.13 * S, 0.16 * S], [0.065 * S, 0.28 * S],
        [0.048 * S, 2.05 * S], [0.08 * S, 2.15 * S], [0.04 * S, 2.24 * S], [0, 2.24 * S]
    ], lodSeg(12, 8));
    const tallPole = makeMesh('carnival_lamp_pole', tallPoleGeo, matIron);
    lampGroup.add(tallPole);
    tallPoleGeo.dispose();

    makeStrutBetween('carnival_lamp_arm', [0, 1.98 * S, 0], [0, 2.10 * S, 0.34 * S], 0.022 * S, matIron, { parent: lampGroup, embed: 0.025 * S });
    makeStrutBetween('carnival_lamp_chain', [0, 2.10 * S, 0.34 * S], [0, 1.88 * S, 0.34 * S], 0.012 * S, matBrass, { parent: lampGroup, embed: 0.02 * S });
    const hangLantern = makeMesh('carnival_hanging_lantern', makeLatheProfile([
        [0, 0], [0.08 * S, 0.04 * S], [0.11 * S, 0.16 * S], [0.07 * S, 0.26 * S], [0, 0.28 * S]
    ], lodSeg(10, 8)), matGlow, false);
    hangLantern.position.set(0, 1.62 * S, 0.34 * S);
    const lanternCap = makeMesh('carnival_lantern_cap', makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.09 * S, 0.07 * S], [0, 0.11 * S]
    ], lodSeg(10, 8)), matBrass);
    lanternCap.position.set(0, 1.86 * S, 0.34 * S);
    lampGroup.add(hangLantern, lanternCap);

    const planterBox = makeMesh('plinth_planter_box', makeRoundedBox(0.56 * S, 0.26 * S, 0.36 * S, 0.03 * S, 2, 2.4), matWood);
    planterBox.position.set(-0.34 * S, 0.13 * S, 0.02 * S);
    const bushTop = makeMesh('plinth_planter_bush', makeSmoothBlob(0.20 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.35, scaleY: 0.78, scaleZ: 0.95 }), matGrass);
    bushTop.position.set(-0.34 * S, 0.30 * S, 0.02 * S);
    lampGroup.add(planterBox, bushTop);

    // ---- 2. Rotary Turntable, Center Column, Steeds & Scalloped Canopy (rotor_pivot) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.deckBaseY, 0], {
        role: 'rotor_spin',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y' }
    }));

    // Turntable Deck (watertight lathe + stepped inner parquet + brass rim)
    const deckGeo = makeLatheProfile([
        [0, 0],
        [L.rDeck, 0],
        [L.rDeck + 0.03 * S, L.deckH * 0.5],
        [L.rDeck, L.deckH],
        [0, L.deckH]
    ], segRound);
    const deckMesh = markNamedPart(makeMesh('carousel_turntable_deck', deckGeo, matWood));
    rotorPivot.add(deckMesh);

    const deckRimGeo = makeLatheProfile([
        [0, L.deckH - 0.02 * S],
        [L.rDeck + 0.045 * S, L.deckH - 0.02 * S],
        [L.rDeck + 0.045 * S, L.deckH + 0.035 * S],
        [L.rDeck - 0.09 * S, L.deckH + 0.035 * S],
        [L.rDeck - 0.11 * S, L.deckH + 0.012 * S],
        [0, L.deckH + 0.012 * S]
    ], segRound);
    const deckRimMesh = makeMesh('carousel_deck_brass_rim', deckRimGeo, matBrass);
    rotorPivot.add(deckRimMesh);

    // Central Gilded Column
    const colTopY = L.deckH + L.poleH;
    const colGeo = makeLatheProfile([
        [0, L.deckH - 0.02 * S],
        [L.rColumn * 1.24, L.deckH - 0.02 * S],
        [L.rColumn * 1.24, L.deckH + 0.24 * S],
        [L.rColumn * 1.06, L.deckH + 0.38 * S],
        [L.rColumn * 0.96, L.deckH + 0.56 * S],
        [L.rColumn * 0.90, L.deckH + L.poleH * 0.72],
        [L.rColumn * 1.08, L.deckH + L.poleH * 0.84],
        [L.rColumn * 1.18, colTopY - 0.10 * S],
        [L.rColumn * 1.28, colTopY + 0.06 * S],
        [0, colTopY + 0.06 * S]
    ], lodSeg(20, 12));
    const colMesh = markNamedPart(makeMesh('carousel_center_column', colGeo, matCream));
    rotorPivot.add(colMesh);

    // Brass decorative bands on central column
    for (const [bi, by, br] of [
        [1, L.deckH + 0.36 * S, L.rColumn * 1.12],
        [2, L.deckH + L.poleH * 0.50, L.rColumn * 0.97],
        [3, L.deckH + L.poleH * 0.85, L.rColumn * 1.14]
    ]) {
        const band = makeMesh(`column_brass_ring_${bi}`, makeLatheProfile([
            [0, -0.055 * S], [br, -0.055 * S], [br + 0.03 * S, 0], [br, 0.055 * S], [0, 0.055 * S]
        ], lodSeg(18, 12)), matBrass);
        band.position.set(0, by, 0);
        rotorPivot.add(band);
    }

    // 4 Circular Carnival Crest Medallions mounted cleanly on central column panels
    const crestMat = makeCanvasDecal('mat_car_crest_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx2d.fillStyle = pal.primary;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 22;
        ctx2d.stroke();
        ctx2d.fillStyle = pal.cream;
        ctx2d.beginPath();
        for (let k = 0; k < 10; k++) {
            const a = (k / 10) * Math.PI * 2 - Math.PI * 0.5;
            const r = k % 2 === 0 ? rad * 0.58 : rad * 0.26;
            if (k === 0) ctx2d.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
            else ctx2d.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.22 });

    const plaqueGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.25 * S, 0.04 * S], [0.22 * S, 0.06 * S], [0, 0.06 * S]
    ], lodSeg(14, 10));
    plaqueGeo.rotateX(Math.PI * 0.5);
    for (let mi = 0; mi < 4; mi++) {
        const ang = (mi / 4) * Math.PI * 2;
        const pHolder = makeGroup(`column_medallion_holder_${mi + 1}`);
        pHolder.position.set(Math.sin(ang) * (L.rColumn * 0.90), L.deckH + L.poleH * 0.50, Math.cos(ang) * (L.rColumn * 0.90));
        pHolder.rotation.y = ang;
        const pMesh = makeMesh(`column_medallion_${mi + 1}`, plaqueGeo, matBrass);
        pHolder.add(pMesh);
        mountSurfaceDecal(`column_crest_${mi + 1}`, pMesh, crestMat, [0.38 * S, 0.38 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: pHolder
        });
        rotorPivot.add(pHolder);
    }
    plaqueGeo.dispose();

    // ---- 3. Carousel Poles & Sculpted Vinyl Carousel Steeds (Shared Cached Geometries) ----
    const poleGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rPole * 1.75, -0.04 * S], [L.rPole * 1.75, 0.08 * S],
        [L.rPole, 0.14 * S], [L.rPole, L.poleH - 0.10 * S],
        [L.rPole * 1.65, L.poleH - 0.02 * S], [L.rPole * 1.65, L.poleH + 0.08 * S], [0, L.poleH + 0.08 * S]
    ], lodSeg(10, 8));

    const horseBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.34 * S, 0.86 * S, 0.13 * S, 2, 2.25));
    const horseNeckGeo = makeRoundedBox(0.22 * S, 0.42 * S, 0.24 * S, 0.08 * S, 2, 2.25, 0.84);
    const horseHeadGeo = makeRoundedBox(0.21 * S, 0.21 * S, 0.38 * S, 0.075 * S, 2, 2.25, 0.82);
    const horseEarGeo = makeRoundedBox(0.055 * S, 0.11 * S, 0.055 * S, 0.02 * S, 1, 2.3, 0.55);
    const horseManeGeo = makeBeveledExtrude([
        [-0.08 * S, 0], [0.06 * S, 0.04 * S], [0.10 * S, 0.24 * S],
        [0.04 * S, 0.44 * S], [-0.08 * S, 0.36 * S]
    ], 0.09 * S, 0.015 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const horseSaddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.41 * S, 0.14 * S, 0.36 * S, 0.04 * S, 2, 2.35));
    const horseLegGeo = makeRoundedBox(0.095 * S, 0.40 * S, 0.105 * S, 0.035 * S, 1, 2.3, 0.82);
    const horseHoofGeo = makeRoundedBox(0.105 * S, 0.09 * S, 0.115 * S, 0.025 * S, 1, 2.4);
    const horseTailGeo = makeTaperedTube([
        [0, 0, 0], [0, -0.10 * S, -0.16 * S], [0, -0.28 * S, -0.22 * S], [0, -0.40 * S, -0.16 * S]
    ], [0.055 * S, 0.072 * S, 0.062 * S, 0.024 * S], lodSeg(8, 6), lodSeg(8, 6));
    const horseEyeGeo = makeSmoothBlob(0.028 * S, { wSeg: 6, hSeg: 6, amp: 0.0 });

    for (let i = 0; i < L.mountCount; i++) {
        const theta = (i / L.mountCount) * Math.PI * 2;
        const px = Math.cos(theta) * L.rTrack;
        const pz = Math.sin(theta) * L.rTrack;
        // Tangential forward direction for counter-clockwise (+Y) spin
        const horseYaw = Math.atan2(-Math.sin(theta), Math.cos(theta));

        const pole = makeMesh(`carousel_pole_${i + 1}`, poleGeo, matBrass);
        pole.position.set(px, L.deckH, pz);
        rotorPivot.add(pole);

        const yBounce = (i % 2 === 0 ? 0.14 : -0.08) * S;
        const horseY = L.deckH + 0.92 * S + yBounce;
        const steedGroup = markNamedPart(makeGroup(`carousel_steed_${i + 1}`));
        steedGroup.position.set(px, horseY, pz);
        steedGroup.rotation.y = horseYaw;
        rotorPivot.add(steedGroup);

        const bodyMat = i % 2 === 0 ? matCream : matHorseAlt;
        const saddleMat = i % 2 === 0 ? matPrimary : matBrass;
        const maneMat = i % 2 === 0 ? matBrass : matCream;

        const body = makeMesh(`steed_${i + 1}_body`, horseBodyGeo, bodyMat);
        body.rotation.x = i % 2 === 0 ? -0.08 : 0.06;
        steedGroup.add(body);

        const neck = makeMesh(`steed_${i + 1}_neck`, horseNeckGeo, bodyMat);
        neck.position.set(0, 0.24 * S, 0.34 * S);
        neck.rotation.x = 0.36;
        steedGroup.add(neck);

        const head = makeMesh(`steed_${i + 1}_head`, horseHeadGeo, bodyMat);
        head.position.set(0, 0.44 * S, 0.48 * S);
        head.rotation.x = 0.42;
        steedGroup.add(head);

        for (const es of [-1, 1]) {
            const ear = makeMesh(`steed_${i + 1}_ear_${es > 0 ? 'l' : 'r'}`, horseEarGeo, bodyMat);
            ear.position.set(es * 0.068 * S, 0.57 * S, 0.39 * S);
            ear.rotation.z = -es * 0.22;
            const eye = makeMesh(`steed_${i + 1}_eye_${es > 0 ? 'l' : 'r'}`, horseEyeGeo, matEye, false);
            eye.position.set(es * 0.098 * S, 0.48 * S, 0.49 * S);
            steedGroup.add(ear, eye);
        }

        const mane = makeMesh(`steed_${i + 1}_mane`, horseManeGeo, maneMat);
        mane.position.set(0, 0.14 * S, 0.24 * S);
        mane.rotation.x = 0.22;
        steedGroup.add(mane);

        const saddle = makeMesh(`steed_${i + 1}_saddle`, horseSaddleGeo, saddleMat);
        saddle.position.set(0, 0.14 * S, -0.02 * S);
        steedGroup.add(saddle);

        const tail = makeMesh(`steed_${i + 1}_tail`, horseTailGeo, maneMat);
        tail.position.set(0, 0.08 * S, -0.40 * S);
        steedGroup.add(tail);

        // 4 Prancing Legs
        const legConfigs = [
            ['fl', 0.12 * S, -0.22 * S, 0.28 * S, -0.58],
            ['fr', -0.12 * S, -0.24 * S, 0.25 * S, -0.32],
            ['bl', 0.12 * S, -0.24 * S, -0.28 * S, 0.38],
            ['br', -0.12 * S, -0.24 * S, -0.26 * S, 0.56]
        ];
        for (const [ltag, lx, ly, lz, lrx] of legConfigs) {
            const leg = makeMesh(`steed_${i + 1}_leg_${ltag}`, horseLegGeo, bodyMat);
            leg.position.set(lx, ly, lz);
            leg.rotation.x = lrx;
            const hoof = makeMesh(`steed_${i + 1}_hoof_${ltag}`, horseHoofGeo, matBrass);
            hoof.position.set(lx, ly - Math.cos(lrx) * 0.20 * S, lz - Math.sin(lrx) * 0.20 * S);
            hoof.rotation.x = lrx;
            steedGroup.add(leg, hoof);
        }

        // Rider seat socket on each carousel steed
        addSocket(`seat_point_${i + 1}`, steedGroup, [0, 0.22 * S, -0.02 * S], [0, 0, 0], {
            accepts: ['character_rider']
        });
    }
    poleGeo.dispose();
    horseBodyGeo.dispose();
    horseNeckGeo.dispose();
    horseHeadGeo.dispose();
    horseEarGeo.dispose();
    horseManeGeo.dispose();
    horseSaddleGeo.dispose();
    horseLegGeo.dispose();
    horseHoofGeo.dispose();
    horseTailGeo.dispose();
    horseEyeGeo.dispose();

    // ---- 4. Scalloped Fascia, Striped Ogee Circus Canopy & Festoon Bulbs ----
    const canopyBaseY = L.deckH + L.poleH - 0.04 * S;

    // Rounding Board (Fascia Drum)
    const fasciaGeo = makeLatheProfile([
        [0, 0],
        [L.rCanopy * 0.96, 0],
        [L.rCanopy, L.fasciaH * 0.15],
        [L.rCanopy, L.fasciaH * 0.85],
        [L.rCanopy * 0.98, L.fasciaH],
        [0, L.fasciaH]
    ], segRound);
    const fasciaMesh = markNamedPart(makeMesh('carousel_fascia_drum', fasciaGeo, matPrimary));
    fasciaMesh.position.set(0, canopyBaseY, 0);
    rotorPivot.add(fasciaMesh);

    // Upper & Lower Brass Trim Rings on Fascia (stepped >= 0.02 * S outward to prevent Z-fighting)
    for (const [ri, ry] of [[1, canopyBaseY + 0.04 * S], [2, canopyBaseY + L.fasciaH - 0.04 * S]]) {
        const ring = makeMesh(`fascia_brass_trim_${ri}`, makeLatheProfile([
            [0, -0.04 * S], [L.rCanopy + 0.035 * S, -0.04 * S],
            [L.rCanopy + 0.055 * S, 0], [L.rCanopy + 0.035 * S, 0.04 * S], [0, 0.04 * S]
        ], segRound), matBrass);
        ring.position.set(0, ry, 0);
        rotorPivot.add(ring);
    }

    // Ogee Circus Tent Canopy Dome
    const domeBaseY = canopyBaseY + L.fasciaH - 0.02 * S;
    const domePts = [[0, 0], [L.rCanopy * 0.98, 0]];
    const domeSamples = 10;
    for (let k = 1; k <= domeSamples; k++) {
        const t = k / domeSamples;
        const r = L.rCanopy * 0.98 * Math.pow(1 - t, 0.88) + 0.14 * S * Math.sin(t * Math.PI) * (1 - t);
        const y = t * L.canopyH;
        domePts.push([Math.max(0.06 * S, r), y]);
    }
    domePts.push([0, L.canopyH + 0.04 * S]);
    const domeGeo = makeLatheProfile(domePts, segRound);
    const domeMesh = markNamedPart(makeMesh('carousel_canopy_dome', domeGeo, matCream));
    domeMesh.position.set(0, domeBaseY, 0);
    rotorPivot.add(domeMesh);

    // 12 Alternating Raised Striped Tent Ribs hugging the ogee canopy profile
    const stripeCount = 12;
    const ribPoints = [];
    const ribRadii = [];
    for (let k = 0; k <= 8; k++) {
        const t = k / 8;
        const r = L.rCanopy * 0.98 * Math.pow(1 - t, 0.88) + 0.14 * S * Math.sin(t * Math.PI) * (1 - t) + 0.025 * S;
        const y = t * L.canopyH;
        ribPoints.push([0, y, r]);
        ribRadii.push((0.26 * (1 - t * 0.82) + 0.04) * S);
    }
    const stripeRibGeo = makeTaperedTube(ribPoints, ribRadii, lodSeg(10, 6), lodSeg(6, 5), {
        profile: 'd_trim', aspect: 0.28, normalHint: [0, 1, 0]
    });
    for (let si = 0; si < stripeCount; si++) {
        const ang = (si / stripeCount) * Math.PI * 2;
        const rib = makeMesh(`canopy_stripe_rib_${si + 1}`, stripeRibGeo, si % 2 === 0 ? matPrimary : matBrass);
        rib.position.set(0, domeBaseY, 0);
        rib.rotation.y = ang;
        rotorPivot.add(rib);
    }
    stripeRibGeo.dispose();

    // Festoon Warm-Amber Bulb Globes around Fascia Perimeter
    const bulbCount = 16;
    const bulbGeo = makeSmoothBlob(L.rBulb, { wSeg: 8, hSeg: 6, amp: 0.0 });
    const bulbY = canopyBaseY + L.fasciaH * 0.50;
    for (let bi = 0; bi < bulbCount; bi++) {
        const ang = (bi / bulbCount) * Math.PI * 2;
        const bulb = makeMesh(`fascia_bulb_${bi + 1}`, bulbGeo, matGlow, false);
        bulb.position.set(Math.sin(ang) * (L.rCanopy + 0.03 * S), bulbY, Math.cos(ang) * (L.rCanopy + 0.03 * S));
        rotorPivot.add(bulb);
    }
    bulbGeo.dispose();

    // Central Crown Cap
    const crownBaseY = domeBaseY + L.canopyH - 0.04 * S;
    const crownGeo = makeLatheProfile([
        [0, 0], [0.46 * S, 0], [0.48 * S, 0.14 * S], [0.34 * S, 0.26 * S],
        [0.18 * S, 0.34 * S], [0, 0.38 * S]
    ], lodSeg(16, 10));
    const crownMesh = markNamedPart(makeMesh('carousel_crown_cap', crownGeo, matBrass));
    crownMesh.position.set(0, crownBaseY, 0);
    rotorPivot.add(crownMesh);

    let roofMountY = crownBaseY + 0.38 * S;

    // Optional Festive Spire Finial, Waving Pennant & Scalloped Bunting Flags (structure knob)
    if (hasPennantsAndBunting) {
        const spireGeo = makeLatheProfile([
            [0, 0], [0.15 * S, 0], [0.22 * S, 0.18 * S], [0.10 * S, 0.34 * S],
            [0.04 * S, L.finialH * 0.86], [0.09 * S, L.finialH * 0.94], [0, L.finialH]
        ], lodSeg(12, 8));
        const spireMesh = markNamedPart(makeMesh('carousel_finial_spire', spireGeo, matBrass));
        spireMesh.position.set(0, crownBaseY + 0.30 * S, 0);
        rotorPivot.add(spireMesh);

        const pennantGeo = makeBeveledExtrude([
            [0, -0.14 * S], [0.64 * S, -0.04 * S], [0.48 * S, 0], [0.64 * S, 0.06 * S], [0, 0.14 * S]
        ], 0.03 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.01 * S });
        const pennantMesh = markNamedPart(makeMesh('carousel_apex_pennant', pennantGeo, matPrimary));
        pennantMesh.position.set(0.02 * S, crownBaseY + 0.30 * S + L.finialH * 0.68, 0);
        rotorPivot.add(pennantMesh);

        const buntingGeo = makeBeveledExtrude([
            [-0.24 * S, 0], [0.24 * S, 0], [0, -0.26 * S]
        ], 0.04 * S, 0.01 * S, { axis: 'z', cornerRadius: 0.015 * S });
        const buntingCount = 12;
        for (let fi = 0; fi < buntingCount; fi++) {
            const ang = ((fi + 0.5) / buntingCount) * Math.PI * 2;
            const flag = makeMesh(`canopy_bunting_${fi + 1}`, buntingGeo, fi % 2 === 0 ? matHorseAlt : matCream);
            flag.position.set(Math.sin(ang) * (L.rCanopy * 0.96), canopyBaseY + 0.02 * S, Math.cos(ang) * (L.rCanopy * 0.96));
            flag.rotation.y = ang;
            rotorPivot.add(flag);
        }
        buntingGeo.dispose();

        roofMountY = crownBaseY + 0.30 * S + L.finialH;
    }

    // ---- 5. Mandatory Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.16 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('roof_mount', rotorPivot, [0, roofMountY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider([plinthMesh, collarMesh, deckMesh], {
        name: 'col_carousel_base', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider([colMesh, fasciaMesh, domeMesh], {
        name: 'col_carousel_canopy', type: 'box', parentNode: rotorPivot, layer: 'mechanism'
    });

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