// Asset: amusement_park_stage | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi amusement park performance stage with proscenium marquee, swappable carnival tent / bandshell roof, backstage vestibule, spotlights, PA stack & balloons.

export const meta = {
    id: 'amusement_park_stage',
    name: 'Amusement Park Stage',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['stage', 'amusement_park', 'carnival', 'festival', 'performance', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carnival_crimson', options: ['carnival_crimson', 'pastel_fairytale', 'midnight_neon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stageWidth: { type: 'number', group: 'proportion', default: 5.8, min: 4.8, max: 6.8, step: 0.5 },
        canopyStyle: { type: 'select', group: 'structure', default: 'carnival_tent', options: ['carnival_tent', 'shell_bandstand'] },
        hasSideRigAndBalloons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Carnival Big-Top Stage', values: { colorway: 'carnival_crimson', accentColor: '', stageWidth: 5.8, canopyStyle: 'carnival_tent', hasSideRigAndBalloons: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Park Pavilion', values: { colorway: 'pastel_fairytale', accentColor: '', stageWidth: 4.8, canopyStyle: 'carnival_tent', hasSideRigAndBalloons: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Festival Arena', values: { colorway: 'carnival_crimson', accentColor: '', stageWidth: 6.8, canopyStyle: 'carnival_tent', hasSideRigAndBalloons: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Neon Starlight Shell', values: { colorway: 'midnight_neon', accentColor: '#FF9E2C', stageWidth: 5.8, canopyStyle: 'shell_bandstand', hasSideRigAndBalloons: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pastel Acoustic Shell', values: { colorway: 'pastel_fairytale', accentColor: '#00E5FF', stageWidth: 5.3, canopyStyle: 'shell_bandstand', hasSideRigAndBalloons: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['carnival_ferris_wheel', 'theme_park_ticket_booth', 'festival_food_cart', 'circus_entrance_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSubdividedSheet,
        makeSmoothBlob, makeStrutBetween, placeOnPlinth, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carnival_crimson', 'pastel_fairytale', 'midnight_neon'], 'carnival_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stageWidth = clamp(options.stageWidth, 4.8, 6.8, 5.8);
    const canopyStyle = pick(options.canopyStyle, ['carnival_tent', 'shell_bandstand'], 'carnival_tent');
    const hasSideRigAndBalloons = options.hasSideRigAndBalloons !== undefined ? Boolean(options.hasSideRigAndBalloons) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stageWidth, canopyStyle, hasSideRigAndBalloons, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carnival_crimson: {
            primary: '#D13B4B', cream: '#FFF4E0', curtain: '#8E2235', wood: '#9C6B3F',
            stone: '#7E8692', dark: '#363C48', brass: '#D9A74A', balloonA: '#2F6FD6', balloonB: '#F4B942', glow: '#FF9E2C'
        },
        pastel_fairytale: {
            primary: '#4DA6D6', cream: '#FFF7EC', curtain: '#D96B96', wood: '#B58458',
            stone: '#9098A4', dark: '#454A5C', brass: '#E3B962', balloonA: '#FF85A1', balloonB: '#70D6A3', glow: '#FFE066'
        },
        midnight_neon: {
            primary: '#35488A', cream: '#DCE6F5', curtain: '#5A2B78', wood: '#6E4C32',
            stone: '#525968', dark: '#242834', brass: '#C99E4E', balloonA: '#00C2D1', balloonB: '#FF4D8D', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.carnival_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthW = (stageWidth + (hasSideRigAndBalloons ? 2.2 : 1.1)) * S;
    const plinthH = 0.24 * S;
    const plinthD = 5.1 * S;
    const deckW = stageWidth * S;
    const deckH = 0.78 * S;
    const deckD = 3.55 * S;
    const deckTopY = plinthH + deckH - 0.02 * S;
    const proscH = 3.35 * S;
    const backWallD = 0.52 * S;
    const backWallZ = -deckD * 0.5 + backWallD * 0.5 + 0.04 * S;
    const colX = deckW * 0.44;
    const colZ = deckD * 0.36;
    const roofBaseY = deckTopY + proscH - 0.06 * S;
    const roofW = deckW + 0.72 * S;
    const roofD = deckD + 0.78 * S;
    const pitchH = 1.95 * S;
    const roofThick = 0.16 * S;
    const roofSag = 0.12 * S;

    const L = strictLayout({
        S, plinthW, plinthH, plinthD, deckW, deckH, deckD, deckTopY,
        proscH, backWallD, backWallZ, colX, colZ,
        roofBaseY, roofW, roofD, pitchH, roofThick, roofSag,
        rCol: 0.22 * S, rBulb: 0.068 * S, rMic: 0.055 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_stage_plinth', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matWood = makeMat('mat_stage_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matPrimary = makeMat('mat_stage_primary', 'primary_surface', { color: pal.primary, roughness: 0.44, metalness: 0.04 });
    const matCream = makeMat('mat_stage_cream', 'secondary_trim', { color: pal.cream, roughness: 0.48, metalness: 0.04 });
    const matCurtain = makeMat('mat_stage_curtain', 'cloth_accent', { color: pal.curtain, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matDark = makeMat('mat_stage_dark', 'primary_surface', { color: pal.dark, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines' });
    const matBrass = makeMat('mat_stage_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matChrome = makeMat('mat_stage_chrome', 'metal_hardware', { color: '#C8D2DC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92 });
    const matBalloonA = makeMat('mat_stage_balloon_a', 'cloth_accent', { color: pal.balloonA, roughness: 0.14, metalness: 0.08 });
    const matBalloonB = makeMat('mat_stage_balloon_b', 'secondary_trim', { color: pal.balloonB, roughness: 0.14, metalness: 0.08 });
    const matGlow = makeMat('mat_stage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matMarqueeSign = makeCanvasDecal('mat_stage_marquee_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.dark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = pal.primary;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(28, 28, w - 56, h - 56);
        ctx2d.fillStyle = pal.cream;
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('WONDER STAGE', w * 0.5, h * 0.52, w - 130);
        for (const sx of [56, w - 56]) {
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(sx, h * 0.5, 18, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, {
        width: 512, height: 160, roughness: 0.32, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carnival_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stage_primary) matByName.mat_stage_primary.color.set(p.primary);
        if (matByName.mat_stage_cream) matByName.mat_stage_cream.color.set(p.cream);
        if (matByName.mat_stage_curtain) matByName.mat_stage_curtain.color.set(p.curtain);
        if (matByName.mat_stage_wood) matByName.mat_stage_wood.color.set(p.wood);
        if (matByName.mat_stage_plinth) matByName.mat_stage_plinth.color.set(p.stone);
        if (matByName.mat_stage_dark) matByName.mat_stage_dark.color.set(p.dark);
        if (matByName.mat_stage_brass) matByName.mat_stage_brass.color.set(p.brass);
        if (matByName.mat_stage_balloon_a) matByName.mat_stage_balloon_a.color.set(p.balloonA);
        if (matByName.mat_stage_balloon_b) matByName.mat_stage_balloon_b.color.set(p.balloonB);
        if (matByName.mat_stage_glow) {
            matByName.mat_stage_glow.color.set(g);
            setDayEmissive(matByName.mat_stage_glow, g, 0.30);
            setNightEmissive(matByName.mat_stage_glow, g, 1.65);
        }
        if (matByName.mat_stage_marquee_decal) {
            setDayEmissive(matByName.mat_stage_marquee_decal, g, 0.22);
            setNightEmissive(matByName.mat_stage_marquee_decal, g, 1.15);
        }
    });

    // 1. Plinth & Stage Deck Platform
    const plinth = markNamedPart(makeMesh('stage_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, L.smoothness), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCurb = makeMesh('stage_plinth_curb', makeRoundedBox(L.deckW + 0.42 * S, 0.14 * S, L.deckD + 0.42 * S, 0.04 * S, 1, L.smoothness), matCream);
    plinthCurb.position.set(0, L.plinthH + 0.05 * S, -0.05 * S);
    animGroup.add(plinthCurb);

    const deckBase = markNamedPart(makeMesh('stage_deck_base', makeRoundedBox(L.deckW, L.deckH - 0.12 * S, L.deckD, 0.06 * S, 2, L.smoothness), matPrimary));
    deckBase.position.set(0, L.plinthH + (L.deckH - 0.12 * S) * 0.5 - 0.015 * S, -0.05 * S);
    animGroup.add(deckBase);

    const deckFloor = markNamedPart(makeMesh('stage_deck_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.14 * S, 0.14 * S, L.deckD + 0.14 * S, 0.04 * S, 2, L.smoothness)), matWood));
    deckFloor.position.set(0, L.deckTopY - 0.07 * S, -0.05 * S);
    animGroup.add(deckFloor);

    const fasciaStrip = makeMesh('stage_front_fascia', makeRoundedBox(L.deckW + 0.18 * S, 0.09 * S, 0.08 * S, 0.02 * S, 1, 2.5), matBrass);
    fasciaStrip.position.set(0, L.deckTopY - 0.13 * S, L.deckD * 0.5 + 0.02 * S);
    animGroup.add(fasciaStrip);

    // Front center steps (3 non-overlapping slabs + brass handrails)
    const stairW = 1.65 * S;
    const stairStartZ = L.deckD * 0.5 + 0.02 * S;
    for (let si = 0; si < 3; si++) {
        const sh = (L.deckH * (3 - si)) / 3.4;
        const sd = 0.28 * S;
        const sz = stairStartZ + (si + 0.5) * sd;
        const stepMesh = makeMesh(`stage_front_step_${si + 1}`, makeRoundedBox(stairW - si * 0.02 * S, sh, sd - 0.015 * S, 0.025 * S, 1, 2.5), si % 2 === 0 ? matWood : matCream);
        stepMesh.position.set(0, L.plinthH + sh * 0.5 - 0.01 * S, sz);
        animGroup.add(stepMesh);
    }
    const postStairGeo = makeRoundedBox(0.065 * S, 0.62 * S, 0.065 * S, 0.015 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const rx = sx * (stairW * 0.5 + 0.06 * S);
        const pTop = makeMesh(`stage_stair_post_top_${sx > 0 ? 'l' : 'r'}`, postStairGeo, matBrass);
        pTop.position.set(rx, L.deckTopY + 0.28 * S, stairStartZ + 0.04 * S);
        const pBot = makeMesh(`stage_stair_post_bot_${sx > 0 ? 'l' : 'r'}`, postStairGeo, matBrass);
        pBot.position.set(rx, L.plinthH + 0.30 * S, stairStartZ + 0.80 * S);
        animGroup.add(pTop, pBot);
        makeStrutBetween(`stage_stair_rail_${sx > 0 ? 'l' : 'r'}`, [rx, L.deckTopY + 0.56 * S, stairStartZ + 0.04 * S], [rx, L.plinthH + 0.58 * S, stairStartZ + 0.80 * S], 0.028 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
    }
    postStairGeo.dispose();

    // 2. Backstage Wall, Rear Vestibule Door & Starlight Backdrop
    const backWall = markNamedPart(makeMesh('stage_back_wall', makeRoundedBox(L.deckW - 0.16 * S, L.proscH, L.backWallD, 0.06 * S, 2, L.smoothness, 0.94), matDark));
    backWall.position.set(0, L.deckTopY + L.proscH * 0.5 - 0.02 * S, L.backWallZ);
    animGroup.add(backWall);

    const backDado = makeMesh('stage_back_dado', makeRoundedBox(L.deckW - 0.04 * S, 0.62 * S, L.backWallD + 0.06 * S, 0.04 * S, 1, 2.5), matPrimary);
    backDado.position.set(0, L.deckTopY + 0.30 * S, L.backWallZ);
    animGroup.add(backDado);

    // Backstage exterior door (-Z) for rich back_34 view
    const backOuterZ = L.backWallZ - L.backWallD * 0.5;
    const backDoor = markNamedPart(makeMesh('stage_backstage_door', makeRecessedPanel(1.04 * S, 1.82 * S, 0.26 * S, 0.10 * S, 0.18 * S, 0.02 * S, { upAxis: '-z' }), matCream));
    backDoor.position.set(-0.65 * S, L.deckTopY + 0.92 * S, backOuterZ - 0.04 * S);
    animGroup.add(backDoor);

    const backAwning = makeMesh('stage_back_awning', makeRoundedBox(1.42 * S, 0.10 * S, 0.56 * S, 0.025 * S, 1, 2.4), matPrimary);
    backAwning.position.set(-0.65 * S, L.deckTopY + 1.96 * S, backOuterZ - 0.26 * S);
    backAwning.rotation.x = -0.24;
    animGroup.add(backAwning);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`stage_back_brace_${sx > 0 ? 'l' : 'r'}`, [-0.65 * S + sx * 0.56 * S, L.deckTopY + 1.54 * S, backOuterZ + 0.02 * S], [-0.65 * S + sx * 0.56 * S, L.deckTopY + 1.90 * S, backOuterZ - 0.46 * S], 0.032 * S, matBrass, { parent: animGroup, embed: 0.025 * S });
    }

    const backStep = makeMesh('stage_back_step', makeRoundedBox(1.36 * S, L.deckH * 0.58, 0.46 * S, 0.03 * S, 1, 2.5), matWood);
    backStep.position.set(-0.65 * S, L.plinthH + L.deckH * 0.29 - 0.01 * S, backOuterZ - 0.26 * S);
    const backBreaker = makeMesh('stage_back_breaker_box', makeRecessedPanel(0.62 * S, 0.78 * S, 0.18 * S, 0.06 * S, 0.06 * S, 0.015 * S, { upAxis: '-z' }), matBrass);
    backBreaker.position.set(1.15 * S, L.deckTopY + 1.25 * S, backOuterZ - 0.04 * S);
    const backSconce = makeMesh('stage_back_sconce', new THREE.SphereGeometry(0.11 * S, 8, 6), matGlow, false);
    backSconce.position.set(-0.65 * S, L.deckTopY + 2.18 * S, backOuterZ - 0.10 * S);
    animGroup.add(backStep, backBreaker, backSconce);

    // Inner starlight backdrop panel (+Z face of back wall)
    const backdropPanel = makeMesh('stage_starlight_panel', makeRecessedPanel(L.deckW * 0.66, L.proscH * 0.68, 0.12 * S, 0.12 * S, 0.06 * S, 0.02 * S), matPrimary);
    backdropPanel.position.set(0, L.deckTopY + L.proscH * 0.48, L.backWallZ + L.backWallD * 0.5 + 0.02 * S);
    animGroup.add(backdropPanel);

    const starGeo = new THREE.OctahedronGeometry(0.13 * S, 0);
    for (const [si, sx, sy] of [
        [1, -0.95 * S, 0.48 * S], [2, 0.95 * S, 0.48 * S], [3, 0, 0.64 * S],
        [4, -0.52 * S, 0.12 * S], [5, 0.52 * S, 0.12 * S]
    ]) {
        const star = makeMesh(`stage_backdrop_star_${si}`, starGeo, matGlow, false);
        star.scale.set(1, 1, 0.35);
        star.position.set(sx, L.deckTopY + L.proscH * 0.48 + sy, L.backWallZ + L.backWallD * 0.5 + 0.06 * S);
        animGroup.add(star);
    }
    starGeo.dispose();

    // 3. Proscenium Columns, Arch Header, Marquee Decal & Bulbs
    const colProfile = [
        [0, 0], [L.rCol * 1.25, 0], [L.rCol * 1.25, 0.22 * S], [L.rCol * 0.98, 0.32 * S],
        [L.rCol * 0.92, L.proscH - 0.36 * S], [L.rCol * 1.28, L.proscH - 0.22 * S],
        [L.rCol * 1.28, L.proscH], [0, L.proscH]
    ];
    const colGeo = makeLatheProfile(colProfile, 12);
    const colRingGeo = makeRoundedBox(L.rCol * 2.35, 0.12 * S, L.rCol * 2.35, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const col = markNamedPart(makeMesh(`stage_proscenium_col_${sx > 0 ? 'l' : 'r'}`, colGeo, matCream));
        col.position.set(sx * L.colX, L.deckTopY - 0.02 * S, L.colZ);
        const capRing = makeMesh(`stage_col_cap_${sx > 0 ? 'l' : 'r'}`, colRingGeo, matBrass);
        capRing.position.set(sx * L.colX, L.deckTopY + L.proscH - 0.12 * S, L.colZ);
        const baseRing = makeMesh(`stage_col_base_${sx > 0 ? 'l' : 'r'}`, colRingGeo, matBrass);
        baseRing.position.set(sx * L.colX, L.deckTopY + 0.08 * S, L.colZ);
        animGroup.add(col, capRing, baseRing);
    }
    colGeo.dispose();
    colRingGeo.dispose();

    const archHeader = markNamedPart(makeMesh('stage_proscenium_header', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.22 * S, 0.56 * S, 0.42 * S, 0.06 * S, 2, L.smoothness)), matPrimary));
    archHeader.position.set(0, L.deckTopY + L.proscH - 0.16 * S, L.colZ);
    animGroup.add(archHeader);

    const marqueeBoard = markNamedPart(makeMesh('stage_marquee_board', makeRoundedBox(L.deckW * 0.64, 0.86 * S, 0.24 * S, 0.05 * S, 2, 2.5), matBrass));
    marqueeBoard.position.set(0, L.deckTopY + L.proscH + 0.26 * S, L.colZ + 0.14 * S);
    animGroup.add(marqueeBoard);

    mountSurfaceDecal('stage_marquee_sign_decal', marqueeBoard, matMarqueeSign, [L.deckW * 0.58, 0.72 * S], {
        face: '+z', surfaceOffset: 0.014 * S, parent: animGroup
    });

    const bulbGeo = new THREE.SphereGeometry(L.rBulb, 8, 6);
    for (let bi = 0; bi < 7; bi++) {
        const u = (bi / 6) * 2 - 1;
        const bulb = makeMesh(`stage_marquee_bulb_${bi + 1}`, bulbGeo, matGlow, false);
        bulb.position.set(u * (L.deckW * 0.42), L.deckTopY + L.proscH - 0.20 * S, L.colZ + 0.24 * S);
        animGroup.add(bulb);
    }
    bulbGeo.dispose();

    // 4. Velvet Stage Curtains & Valance
    const curtainH = L.proscH - 0.42 * S;
    const curtainGeo = makeSubdividedSheet(0.86 * S, curtainH, 0.12 * S, {
        segX: 8, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.86, pleatAmp: 0.055 * S, pleatCount: 4, centered: true
    });
    for (const sx of [-1, 1]) {
        const curt = markNamedPart(makeMesh(`stage_curtain_${sx > 0 ? 'l' : 'r'}`, curtainGeo, matCurtain));
        curt.position.set(sx * (L.colX - 0.48 * S), L.deckTopY + curtainH * 0.5, L.colZ - 0.22 * S);
        animGroup.add(curt);
    }
    curtainGeo.dispose();

    const valanceGeo = makeSubdividedSheet(L.deckW * 0.82, 0.52 * S, 0.10 * S, {
        segX: 12, segY: 4, pleatAmp: 0.04 * S, pleatCount: 6, centered: true
    });
    const valance = makeMesh('stage_curtain_valance', valanceGeo, matCurtain);
    valance.position.set(0, L.deckTopY + L.proscH - 0.52 * S, L.colZ - 0.16 * S);
    animGroup.add(valance);
    valanceGeo.dispose();

    // 5. Swappable Canopy Roof (carnival_tent vs shell_bandstand)
    let roofPeakY = L.roofBaseY + L.pitchH;
    if (canopyStyle === 'carnival_tent') {
        const tentRoof = markNamedPart(makeMesh('stage_tent_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matPrimary));
        tentRoof.position.set(0, L.roofBaseY, -0.05 * S);
        animGroup.add(tentRoof);

        const gHalfD = L.deckD * 0.48;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.deckW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sx of [-1, 1]) {
            const g = makeMesh(`stage_tent_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matCream);
            g.position.set(sx * (L.deckW * 0.45), L.roofBaseY, -0.05 * S);
            animGroup.add(g);
        }
        gableGeo.dispose();

        const ridgeBeam = makeMesh('stage_tent_ridge', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW * 0.72, 0.22 * S, 0.26 * S, 0.04 * S, 2, 2.5)), matBrass);
        ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.05 * S, -0.05 * S);
        animGroup.add(ridgeBeam);

        // Festive cream stripe ribs on front & back slopes
        for (let ri = -2; ri <= 2; ri++) {
            const rx = ri * (L.roofW * 0.17);
            for (const sz of [-1, 1]) {
                const zTop = -0.05 * S + sz * 0.12 * S;
                const zBot = -0.05 * S + sz * (L.roofD * 0.46);
                const yTop = L.roofBaseY + L.pitchH + 0.02 * S;
                const yBot = L.roofBaseY + 0.08 * S;
                makeStrutBetween(`stage_tent_stripe_${ri + 3}_${sz > 0 ? 'f' : 'b'}`, [rx, yTop, zTop], [rx, yBot, zBot], 0.075 * S, matCream, { parent: animGroup, embed: 0.02 * S });
            }
        }

        const finialGeo = makeLatheProfile([[0, 0], [0.14 * S, 0.06 * S], [0.06 * S, 0.42 * S], [0.16 * S, 0.56 * S], [0.03 * S, 0.74 * S], [0, 0.76 * S]], 10);
        const topSpire = markNamedPart(makeMesh('stage_tent_spire', finialGeo, matBrass));
        topSpire.position.set(0, L.roofBaseY + L.pitchH + 0.10 * S, -0.05 * S);
        animGroup.add(topSpire);
        finialGeo.dispose();
        roofPeakY = L.roofBaseY + L.pitchH + 0.86 * S;
    } else {
        // Acoustic shell_bandstand arched vault with stepped ribs & sunburst crown
        const shellPts = [];
        const shellRx = L.deckW * 0.54;
        const shellH = L.pitchH * 0.92;
        for (let i = 0; i <= 14; i++) {
            const a = (i / 14) * Math.PI;
            shellPts.push([Math.cos(a) * shellRx, Math.sin(a) * shellH]);
        }
        shellPts.push([-shellRx * 0.86, 0]);
        for (let i = 14; i >= 0; i--) {
            const a = (i / 14) * Math.PI;
            shellPts.push([Math.cos(a) * (shellRx - 0.24 * S), Math.sin(a) * (shellH - 0.22 * S)]);
        }
        const shellVaultGeo = makeBeveledExtrude(shellPts, L.deckD + 0.36 * S, 0.05 * S, { axis: 'z', cornerRadius: 0.03 * S });
        const shellVault = markNamedPart(makeMesh('stage_bandstand_shell', shellVaultGeo, matPrimary));
        shellVault.position.set(0, L.roofBaseY - 0.04 * S, -0.05 * S);
        animGroup.add(shellVault);
        shellVaultGeo.dispose();

        const ribGeo = makeBeveledExtrude(shellPts, 0.16 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.02 * S });
        for (let ri = 0; ri < 4; ri++) {
            const rz = -L.deckD * 0.44 + (ri / 3) * (L.deckD * 0.88);
            const rib = makeMesh(`stage_shell_rib_${ri + 1}`, ribGeo, ri % 2 === 0 ? matCream : matBrass);
            rib.scale.set(1.03, 1.03, 1);
            rib.position.set(0, L.roofBaseY - 0.04 * S, rz);
            animGroup.add(rib);
        }
        ribGeo.dispose();

        const crownSun = markNamedPart(makeMesh('stage_shell_sunburst', makeRoundedBox(1.15 * S, 0.42 * S, 0.18 * S, 0.06 * S, 2, 2.5), matBrass));
        crownSun.position.set(0, L.roofBaseY + shellH + 0.12 * S, L.colZ);
        animGroup.add(crownSun);
        roofPeakY = L.roofBaseY + shellH + 0.34 * S;
    }

    // 6. Overhead Lighting Truss, Spotlights, Floor Monitors & Performance Mic
    const trussY = L.deckTopY + L.proscH - 0.50 * S;
    makeStrutBetween('stage_light_truss_bar', [-L.colX + 0.12 * S, trussY, L.colZ - 0.45 * S], [L.colX - 0.12 * S, trussY, L.colZ - 0.45 * S], 0.042 * S, matChrome, { parent: animGroup, embed: 0.04 * S });
    const spotGeo = makeLatheProfile([[0, 0], [0.10 * S, 0.02 * S], [0.14 * S, 0.28 * S], [0.12 * S, 0.30 * S], [0, 0.30 * S]], 10);
    const spotLensGeo = new THREE.SphereGeometry(0.10 * S, 8, 6);
    for (let li = 0; li < 4; li++) {
        const lx = (-0.32 + li * 0.213) * L.deckW;
        const spot = makeMesh(`stage_spotlight_${li + 1}`, spotGeo, matDark);
        spot.position.set(lx, trussY - 0.06 * S, L.colZ - 0.45 * S);
        spot.rotation.x = Math.PI * 0.72;
        const lens = makeMesh(`stage_spot_lens_${li + 1}`, spotLensGeo, matGlow, false);
        lens.position.set(lx, trussY - 0.25 * S, L.colZ - 0.64 * S);
        animGroup.add(spot, lens);
    }
    spotGeo.dispose();
    spotLensGeo.dispose();

    const wedgePts = [[-0.24 * S, 0], [0.24 * S, 0], [0.22 * S, 0.12 * S], [-0.14 * S, 0.28 * S], [-0.24 * S, 0.24 * S]];
    const wedgeGeo = makeBeveledExtrude(wedgePts, 0.56 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sx of [-1, 1]) {
        const mon = makeMesh(`stage_wedge_monitor_${sx > 0 ? 'l' : 'r'}`, wedgeGeo, matDark);
        mon.position.set(sx * (L.deckW * 0.24), L.deckTopY - 0.01 * S, L.deckD * 0.34);
        mon.rotation.y = sx * -0.18;
        animGroup.add(mon);
    }
    wedgeGeo.dispose();

    const micBaseGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.20 * S, 0.06 * S], [0.06 * S, 0.10 * S], [0, 0.10 * S]], 10);
    const micBase = markNamedPart(makeMesh('stage_mic_base', micBaseGeo, matDark));
    micBase.position.set(0, L.deckTopY - 0.01 * S, 0.48 * S);
    animGroup.add(micBase);
    micBaseGeo.dispose();
    makeStrutBetween('stage_mic_pole', [0, L.deckTopY + 0.06 * S, 0.48 * S], [0, L.deckTopY + 1.28 * S, 0.48 * S], 0.018 * S, matChrome, { parent: animGroup, embed: 0.02 * S });
    const micHead = makeMesh('stage_mic_capsule', new THREE.SphereGeometry(L.rMic, 10, 8), matChrome);
    micHead.scale.set(0.85, 1.35, 0.85);
    micHead.position.set(0, L.deckTopY + 1.34 * S, 0.48 * S);
    micHead.rotation.x = 0.32;
    animGroup.add(micHead);

    // 7. Hero Asymmetric Side Rig: PA Speaker Stack (+X) & Festive Balloon Bouquet + Pennant Mast (-X)
    if (hasSideRigAndBalloons) {
        const paX = L.deckW * 0.5 + 0.56 * S;
        const paZ = 0.22 * S;
        const paSub = markNamedPart(makeMesh('stage_pa_subwoofer', makeRoundedBox(0.88 * S, 1.05 * S, 0.82 * S, 0.05 * S, 2, 2.5), matDark));
        paSub.position.set(paX, L.plinthH + 0.52 * S, paZ);
        const paTop = markNamedPart(makeMesh('stage_pa_top_cab', makeRoundedBox(0.76 * S, 0.96 * S, 0.72 * S, 0.05 * S, 2, 2.5), matDark));
        paTop.position.set(paX, L.plinthH + 1.50 * S, paZ);
        const paGrille1 = makeMesh('stage_pa_grille_bot', makeRecessedPanel(0.68 * S, 0.76 * S, 0.08 * S, 0.06 * S, 0.04 * S, 0.015 * S), matBrass);
        paGrille1.position.set(paX, L.plinthH + 0.52 * S, paZ + 0.40 * S);
        const paGrille2 = makeMesh('stage_pa_grille_top', makeRecessedPanel(0.58 * S, 0.68 * S, 0.08 * S, 0.05 * S, 0.04 * S, 0.015 * S), matBrass);
        paGrille2.position.set(paX, L.plinthH + 1.50 * S, paZ + 0.35 * S);
        animGroup.add(paSub, paTop, paGrille1, paGrille2);

        // Pennant mast on +X rear corner
        const poleX = L.deckW * 0.5 + 0.62 * S;
        const poleZ = -0.82 * S;
        makeStrutBetween('stage_pennant_pole', [poleX, L.plinthH - 0.02 * S, poleZ], [poleX, L.deckTopY + L.proscH + 0.65 * S, poleZ], 0.042 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        const poleFinial = makeMesh('stage_pennant_finial', new THREE.SphereGeometry(0.11 * S, 8, 6), matBrass);
        poleFinial.position.set(poleX, L.deckTopY + L.proscH + 0.72 * S, poleZ);
        const flagGeo = makeSubdividedSheet(0.95 * S, 0.48 * S, 0.04 * S, { segX: 6, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.22, curveZ: 0.14 * S, centered: false });
        const pennant = markNamedPart(makeMesh('stage_pennant_banner', flagGeo, matPrimary));
        pennant.position.set(poleX + 0.03 * S, L.deckTopY + L.proscH + 0.58 * S, poleZ);
        pennant.rotation.z = -Math.PI * 0.5;
        pennant.rotation.y = 0.25;
        animGroup.add(poleFinial, pennant);
        flagGeo.dispose();

        // Balloon cluster on weighted plinth-clamped stand (-X wing)
        const bStand = markNamedPart(makeMesh('stage_balloon_stand', makeRoundedBox(0.56 * S, 0.44 * S, 0.56 * S, 0.06 * S, 2, 2.5), matPrimary));
        placeOnPlinth(bStand, plinth, { xRatio: -0.84, zRatio: 0.34, margin: 0.22 * S, embed: 0.02 * S });
        animGroup.add(bStand);

        const bGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.92, scaleY: 1.12, scaleZ: 0.92 });
        const bx0 = bStand.position.x;
        const by0 = bStand.position.y + 0.20 * S;
        const bz0 = bStand.position.z;
        const balloonOffsets = [
            [-0.14 * S, 1.52 * S, 0.08 * S, matBalloonA],
            [0.16 * S, 1.74 * S, -0.06 * S, matBalloonB],
            [-0.02 * S, 1.96 * S, 0.12 * S, matPrimary],
            [0.10 * S, 1.38 * S, 0.16 * S, matCream]
        ];
        for (const [bi, [dx, dy, dz, bMat]] of balloonOffsets.entries()) {
            const bln = makeMesh(`stage_balloon_${bi + 1}`, bGeo, bMat);
            bln.position.set(bx0 + dx, by0 + dy, bz0 + dz);
            animGroup.add(bln);
            makeStrutBetween(`stage_balloon_string_${bi + 1}`, [bx0, by0, bz0], [bx0 + dx, by0 + dy - 0.26 * S, bz0 + dz], 0.010 * S, matCream, { parent: animGroup, embed: 0.015 * S });
        }
        bGeo.dispose();
    }

    // 8. Standard Sockets & Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofPeakY + 0.10 * S, -0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [0, L.deckTopY, 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, deckBase, deckFloor], { name: 'col_stage_platform', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([backWall, archHeader, marqueeBoard], { name: 'col_stage_frame', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(animGroup, { name: 'col_stage_envelope', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}