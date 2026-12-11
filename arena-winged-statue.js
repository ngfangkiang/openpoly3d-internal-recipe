// Asset: arena_winged_statue | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Monumental Greco-Roman winged victory statue on a stepped arena pedestal with bronze braziers, laurel banner, spear, and aegis shield.

export const meta = {
    id: 'arena_winged_statue',
    name: 'Arena Winged Statue',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_monument', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['arena', 'statue', 'winged', 'victory', 'greco_roman', 'monument', 'marble', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'marble_gilt', options: ['marble_gilt', 'bronze_patina', 'obsidian_ember'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        pedestalHeight: { type: 'number', group: 'proportion', default: 2.2, min: 1.7, max: 2.7, step: 0.25 },
        hasBraziersAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Marble & Gilt Victory',
            values: { colorway: 'marble_gilt', accentColor: '', wingSpanRatio: 1.0, pedestalHeight: 2.2, hasBraziersAndBanner: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Arena Shrine',
            values: { colorway: 'marble_gilt', accentColor: '', wingSpanRatio: 0.85, pedestalHeight: 1.7, hasBraziersAndBanner: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Colosseum Monument',
            values: { colorway: 'marble_gilt', accentColor: '', wingSpanRatio: 1.2, pedestalHeight: 2.7, hasBraziersAndBanner: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Torchlight Arena',
            values: { colorway: 'obsidian_ember', accentColor: '#FF9E2C', wingSpanRatio: 1.05, pedestalHeight: 2.2, hasBraziersAndBanner: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Verdigris Bronze Sentinel',
            values: { colorway: 'bronze_patina', accentColor: '#00E5FF', wingSpanRatio: 1.15, pedestalHeight: 1.95, hasBraziersAndBanner: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arena_colosseum_arch', 'arena_champion_brazier', 'gladiator_weapon_rack', 'greco_roman_triumphal_column'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeSubdividedSheet, makeSmoothBlob,
        makeVinylHead, makeHairCap, makeFeatherGeo, makeDiamondBlade, makeStrutBetween,
        bakeConvexEdgeHighlight, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['marble_gilt', 'bronze_patina', 'obsidian_ember'], 'marble_gilt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanRatio = clamp(options.wingSpanRatio, 0.85, 1.2, 1.0);
    const pedestalHeight = clamp(options.pedestalHeight, 1.7, 2.7, 2.2);
    const hasBraziersAndBanner = options.hasBraziersAndBanner !== undefined ? Boolean(options.hasBraziersAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpanRatio, pedestalHeight, hasBraziersAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        marble_gilt: {
            marble: '#EAE4D8', plinthDark: '#6A7078', statue: '#F3EDE2',
            gilt: '#D4A24C', bronzeDark: '#473D35', drape: '#B83642', glow: '#FF9E2C'
        },
        bronze_patina: {
            marble: '#CFC8BC', plinthDark: '#525A58', statue: '#5C8A78',
            gilt: '#C89B4B', bronzeDark: '#363E3D', drape: '#2F6FD6', glow: '#00E5FF'
        },
        obsidian_ember: {
            marble: '#454A54', plinthDark: '#262A32', statue: '#5A606D',
            gilt: '#D49A42', bronzeDark: '#20232A', drape: '#9E2A38', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.marble_gilt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pedH = pedestalHeight * S;
    const step1H = 0.28 * S;
    const step2H = 0.26 * S;
    const abacusH = 0.22 * S;
    const shaftH = Math.max(0.85 * S, pedH - step1H - step2H - abacusH);
    const pedTopY = step1H + step2H + shaftH + abacusH - 0.06 * S;
    const statueH = 3.45 * S;
    const socleH = 0.22 * S;
    const skirtBaseY = pedTopY + socleH - 0.04 * S;
    const skirtH = 1.48 * S;
    const torsoBaseY = skirtBaseY + skirtH - 0.08 * S;
    const torsoH = 0.96 * S;
    const neckBaseY = torsoBaseY + torsoH - 0.05 * S;
    const headH = 0.58 * S;
    const headCenterY = neckBaseY + 0.14 * S + headH * 0.44;
    const crownTopY = headCenterY + headH * 0.58;

    const L = strictLayout({
        S,
        wingSpanRatio,
        hasBraziersAndBanner,
        step1W: 3.85 * S, step1H, step1D: 3.85 * S,
        step2W: 3.12 * S, step2H, step2D: 3.12 * S,
        shaftW: 2.18 * S, shaftH, shaftD: 2.18 * S,
        abacusW: 2.52 * S, abacusH, abacusD: 2.52 * S,
        pedTopY,
        statueH,
        socleW: 1.54 * S, socleH, socleD: 1.44 * S,
        skirtBaseY, skirtH,
        torsoBaseY, torsoH,
        neckBaseY, headH, headCenterY, crownTopY,
        wingSpan: 2.35 * S * wingSpanRatio,
        wingLift: 1.55 * S * wingSpanRatio,
        rShield: 0.56 * S,
        rSpear: 0.036 * S
    });

    const matMarble = makeMat('mat_statue_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matPlinthDark = makeMat('mat_statue_plinth_dark', 'stone_mineral', {
        color: pal.plinthDark, roughness: 0.90, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStatue = makeMat('mat_statue_body', 'primary_surface', {
        color: pal.statue, roughness: colorway === 'bronze_patina' ? 0.42 : 0.52,
        metalness: colorway === 'bronze_patina' ? 0.34 : 0.06, microKind: 'stone'
    });
    const matGilt = makeMat('mat_statue_gilt', 'metal_hardware', {
        color: pal.gilt, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBronzeDark = makeMat('mat_statue_bronze_dark', 'metal_hardware', {
        color: pal.bronzeDark, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matDrape = makeMat('mat_statue_drape', 'cloth_accent', {
        color: pal.drape, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_statue_ember', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.marble_gilt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_statue_marble) matByName.mat_statue_marble.color.set(p.marble);
        if (matByName.mat_statue_plinth_dark) matByName.mat_statue_plinth_dark.color.set(p.plinthDark);
        if (matByName.mat_statue_body) {
            matByName.mat_statue_body.color.set(p.statue);
            const isBronze = applied.colorway === 'bronze_patina';
            setBasePbr(matByName.mat_statue_body, { roughness: isBronze ? 0.42 : 0.52, metalness: isBronze ? 0.34 : 0.06 });
        }
        if (matByName.mat_statue_gilt) matByName.mat_statue_gilt.color.set(p.gilt);
        if (matByName.mat_statue_bronze_dark) matByName.mat_statue_bronze_dark.color.set(p.bronzeDark);
        if (matByName.mat_statue_drape) matByName.mat_statue_drape.color.set(p.drape);
        if (matByName.mat_statue_ember) {
            matByName.mat_statue_ember.color.set(g);
            setDayEmissive(matByName.mat_statue_ember, g, 0.30);
            setNightEmissive(matByName.mat_statue_ember, g, 1.65);
        }
    });

    // ---- 1. Stepped Greco-Roman Arena Pedestal ----
    const step1 = markNamedPart(makeMesh('statue_step_lower', makeRoundedBox(L.step1W, L.step1H, L.step1D, 0.08 * S, 2, 2.45), matPlinthDark));
    step1.position.set(0, L.step1H * 0.5, 0);
    animGroup.add(step1);

    const step2 = markNamedPart(makeMesh('statue_step_upper', makeRoundedBox(L.step2W, L.step2H, L.step2D, 0.07 * S, 2, 2.45), matMarble));
    step2.position.set(0, L.step1H + L.step2H * 0.5 - 0.02 * S, 0);
    animGroup.add(step2);

    const shaftBaseY = L.step1H + L.step2H - 0.04 * S;
    const pedDado = makeMesh('statue_pedestal_dado', makeRoundedBox(L.shaftW + 0.24 * S, 0.24 * S, L.shaftD + 0.24 * S, 0.05 * S, 2, 2.5), matPlinthDark);
    pedDado.position.set(0, shaftBaseY + 0.12 * S, 0);
    animGroup.add(pedDado);

    const pedShaft = markNamedPart(makeMesh('statue_pedestal_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.08 * S, 2, 2.5, 0.92)), matMarble));
    pedShaft.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(pedShaft);

    const corniceY = shaftBaseY + L.shaftH - 0.04 * S;
    const pedCornice = makeMesh('statue_pedestal_cornice', makeRoundedBox(L.abacusW - 0.12 * S, 0.16 * S, L.abacusD - 0.12 * S, 0.04 * S, 2, 2.5), matGilt);
    pedCornice.position.set(0, corniceY - 0.06 * S, 0);
    const pedAbacus = markNamedPart(makeMesh('statue_pedestal_abacus', makeRoundedBox(L.abacusW, L.abacusH, L.abacusD, 0.06 * S, 2, 2.45), matMarble));
    pedAbacus.position.set(0, corniceY + L.abacusH * 0.5 - 0.02 * S, 0);
    animGroup.add(pedCornice, pedAbacus);

    // Corner fluted classical pilasters
    const pilH = L.shaftH - 0.24 * S;
    const pilGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.09 * S], [0.115 * S, 0.13 * S],
        [0.105 * S, pilH * 0.5], [0.095 * S, pilH - 0.12 * S], [0.145 * S, pilH - 0.06 * S],
        [0.15 * S, pilH], [0, pilH]
    ], 12);
    const pilCapGeo = makeRoundedBox(0.32 * S, 0.09 * S, 0.32 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pil = makeMesh(`pedestal_pilaster_${tag}`, pilGeo, matMarble);
            pil.position.set(sx * (L.shaftW * 0.44), shaftBaseY + 0.16 * S, sz * (L.shaftD * 0.44));
            const cap = makeMesh(`pedestal_pilaster_cap_${tag}`, pilCapGeo, matGilt);
            cap.position.set(sx * (L.shaftW * 0.44), shaftBaseY + 0.16 * S + pilH + 0.03 * S, sz * (L.shaftD * 0.44));
            animGroup.add(pil, cap);
        }
    }
    pilGeo.dispose();
    pilCapGeo.dispose();

    // Front recessed dedicatory plaque (+Z), back relief (-Z), and side panels (±X)
    const plaqueY = shaftBaseY + L.shaftH * 0.54;
    const taperAtPlaque = 1 - 0.08 * 0.54;
    const zFacePlaque = L.shaftD * 0.5 * taperAtPlaque;
    const plaqueFrame = markNamedPart(makeMesh('statue_front_plaque', makeRecessedPanel(1.24 * S, 0.72 * S, 0.14 * S, 0.10 * S, 0.07 * S, 0.02 * S), matBronzeDark));
    plaqueFrame.position.set(0, plaqueY, zFacePlaque + 0.05 * S);
    animGroup.add(plaqueFrame);

    const matPlaqueDecal = makeCanvasDecal('mat_arena_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A2520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gilt;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = pal.gilt;
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(26, 26, w - 52, h - 52);
        ctx2d.fillStyle = pal.gilt;
        ctx2d.font = 'bold 54px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('VICTORIA', w * 0.5, h * 0.40, w - 72);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px Georgia, serif';
        ctx2d.fillText('ARENA INVICTA', w * 0.5, h * 0.68, w - 96);
    }, {
        width: 512, height: 256, roughness: 0.34, metalness: 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('statue_plaque_inscription', plaqueFrame, matPlaqueDecal, [1.0 * S, 0.50 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.07 * S, surfaceOffset: 0.008 * S, parent: animGroup
    });

    const backRelief = makeMesh('statue_back_relief_frame', makeRecessedPanel(1.12 * S, 0.72 * S, 0.12 * S, 0.10 * S, 0.06 * S, 0.02 * S, { face: '-z' }), matPlinthDark);
    backRelief.position.set(0, plaqueY, -(zFacePlaque + 0.04 * S));
    const backBoss = makeMesh('statue_back_rosette', makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.22 * S, 0.04 * S], [0.12 * S, 0.07 * S], [0, 0.08 * S]
    ], 12), matGilt);
    backBoss.rotation.x = -Math.PI * 0.5;
    backBoss.position.set(0, plaqueY, -(zFacePlaque + 0.045 * S));
    animGroup.add(backRelief, backBoss);

    for (const sx of [-1, 1]) {
        const sidePanel = makeMesh(`statue_side_panel_${sx > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.12 * S, 0.72 * S, 1.08 * S, 0.10 * S, 0.06 * S, 0.02 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matPlinthDark);
        sidePanel.position.set(sx * (L.shaftW * 0.5 * taperAtPlaque + 0.04 * S), plaqueY, 0);
        animGroup.add(sidePanel);
    }

    // ---- 2. Sculpted Winged Victory Figure ----
    const socle = markNamedPart(makeMesh('statue_figure_socle', makeRoundedBox(L.socleW, L.socleH, L.socleD, 0.06 * S, 2, 2.4), matPlinthDark));
    socle.position.set(0, L.pedTopY + L.socleH * 0.5 - 0.02 * S, 0);
    animGroup.add(socle);

    // Flowing pleated marble skirt / lower robe
    const skirtProfile = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const pleat = 1 + 0.065 * Math.cos(a * 6);
        skirtProfile.push([Math.cos(a) * pleat, Math.sin(a) * pleat]);
    }
    const skirtGeo = makeLoftSurface([
        [0, L.skirtBaseY, 0.04 * S],
        [0, L.skirtBaseY + L.skirtH * 0.35, 0.02 * S],
        [0, L.skirtBaseY + L.skirtH * 0.72, 0],
        [0, L.skirtBaseY + L.skirtH, -0.02 * S]
    ], [
        { t: 0, profile: skirtProfile, scaleX: 0.58 * S, scaleY: 0.50 * S },
        { t: 0.38, profile: skirtProfile, scaleX: 0.44 * S, scaleY: 0.39 * S },
        { t: 0.75, profile: skirtProfile, scaleX: 0.35 * S, scaleY: 0.31 * S },
        { t: 1.0, profile: skirtProfile, scaleX: 0.28 * S, scaleY: 0.24 * S }
    ], { tubularSeg: 14, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    const skirtMesh = markNamedPart(makeMesh('statue_draped_skirt', skirtGeo, matStatue));
    animGroup.add(skirtMesh);

    const sashPts = [
        [0.14 * S, L.torsoBaseY + 0.06 * S, 0.24 * S],
        [0.06 * S, L.skirtBaseY + L.skirtH * 0.62, 0.36 * S],
        [-0.08 * S, L.skirtBaseY + L.skirtH * 0.28, 0.44 * S],
        [-0.18 * S, L.skirtBaseY + 0.08 * S, 0.48 * S]
    ];
    const frontSash = makeMesh('statue_front_sash', makeTaperedTube(sashPts, [0.11 * S, 0.13 * S, 0.14 * S, 0.10 * S], 12, 8, {
        profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1]
    }), matDrape);
    animGroup.add(frontSash);

    // Heroic sculpted torso & cuirass belt
    const torsoGeo = makeLoftSurface([
        [0, L.torsoBaseY, -0.02 * S],
        [0, L.torsoBaseY + L.torsoH * 0.35, 0.02 * S],
        [0, L.torsoBaseY + L.torsoH * 0.74, 0.03 * S],
        [0, L.torsoBaseY + L.torsoH, 0.0]
    ], [
        { t: 0, profile: 'circle', scaleX: 0.27 * S, scaleY: 0.23 * S },
        { t: 0.35, profile: 'circle', scaleX: 0.32 * S, scaleY: 0.27 * S },
        { t: 0.74, profile: 'circle', scaleX: 0.42 * S, scaleY: 0.30 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.26 * S, scaleY: 0.20 * S }
    ], { tubularSeg: 12, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    const torsoMesh = markNamedPart(makeMesh('statue_hero_torso', torsoGeo, matStatue));
    animGroup.add(torsoMesh);

    const beltGeo = makeLatheProfile([
        [0, 0], [0.31 * S, 0], [0.33 * S, 0.06 * S], [0.31 * S, 0.12 * S], [0, 0.12 * S]
    ], 16, [1.0, 1.0, 0.86]);
    const beltMesh = makeMesh('statue_waist_belt', beltGeo, matGilt);
    beltMesh.position.set(0, L.torsoBaseY + 0.02 * S, 0);
    animGroup.add(beltMesh);

    const chlamysPts = [
        [0.32 * S, L.torsoBaseY + L.torsoH * 0.84, 0.06 * S],
        [0.14 * S, L.torsoBaseY + L.torsoH * 0.56, 0.30 * S],
        [-0.22 * S, L.torsoBaseY + L.torsoH * 0.24, 0.26 * S],
        [-0.31 * S, L.torsoBaseY + 0.08 * S, 0.02 * S]
    ];
    const chlamys = makeMesh('statue_chlamys_sash', makeTaperedTube(chlamysPts, [0.11 * S, 0.12 * S, 0.11 * S, 0.09 * S], 12, 8, {
        profile: 'strap', aspect: 0.32, normalHint: [0, 0, 1]
    }), matDrape);
    animGroup.add(chlamys);

    const backCapeGeo = makeSubdividedSheet(0.66 * S, 1.45 * S, 0.045 * S, {
        segX: 8, segY: 10, topWidthRatio: 0.72, bottomWidthRatio: 1.24,
        curveZ: -0.22 * S, wrapCurvX: 0.65, pleatAmp: 0.03 * S, pleatCount: 4, centered: false
    });
    const backCape = makeMesh('statue_back_cloak', backCapeGeo, matDrape);
    backCape.position.set(0, L.torsoBaseY + L.torsoH * 0.78, -0.26 * S);
    animGroup.add(backCape);

    // Classical head, chignon hair bun, and gilded laurel crown
    const neckGeo = makeLatheProfile([
        [0, 0], [0.145 * S, 0], [0.12 * S, 0.14 * S], [0.135 * S, 0.24 * S], [0, 0.24 * S]
    ], 12);
    const neckMesh = makeMesh('statue_neck', neckGeo, matStatue);
    neckMesh.position.set(0, L.neckBaseY, 0.01 * S);
    animGroup.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('statue_head', makeVinylHead(L.headH, 16), matStatue));
    headMesh.position.set(0, L.headCenterY, 0.03 * S);
    animGroup.add(headMesh);

    const hairCap = makeMesh('statue_hair_cap', makeHairCap(L.headH, {
        crownExpand: 1.07, sideExpand: 1.06, backExpand: 1.10, frontCutRatio: 0.18, backCutRatio: -0.34
    }), matStatue);
    hairCap.position.set(0, L.headCenterY, 0.03 * S);
    const hairBun = makeMesh('statue_hair_chignon', makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.05 }), matStatue);
    hairBun.position.set(0, L.headCenterY + 0.02 * S, -L.headH * 0.48);
    animGroup.add(hairCap, hairBun);

    const wreathPts = [];
    for (let i = 0; i <= 14; i++) {
        const a = -Math.PI * 0.78 + (i / 14) * Math.PI * 1.56;
        wreathPts.push([Math.sin(a) * L.headH * 0.49, L.headCenterY + L.headH * 0.22 + Math.cos(a) * 0.03 * S, 0.03 * S + Math.cos(a) * L.headH * 0.47]);
    }
    const laurelCrown = markNamedPart(makeMesh('statue_laurel_crown', makeTaperedTube(wreathPts, 0.034 * S, 14, 8), matGilt));
    animGroup.add(laurelCrown);

    const leafGeo = makeFeatherGeo(0.16 * S, 0.065 * S, 0.016 * S, { segL: 4, ringPts: 6, droop: 0.02 * S, style: 'avian_organic' });
    for (const sx of [-1, 1]) {
        for (let li = 0; li < 3; li++) {
            const leaf = makeMesh(`statue_laurel_leaf_${sx > 0 ? 'l' : 'r'}_${li + 1}`, leafGeo, matGilt);
            const ang = sx * (0.38 + li * 0.42);
            leaf.position.set(Math.sin(ang) * L.headH * 0.50, L.headCenterY + L.headH * 0.24 + li * 0.02 * S, 0.03 * S + Math.cos(ang) * L.headH * 0.46);
            leaf.rotation.set(-0.55, ang + sx * 0.35, sx * 0.25);
            animGroup.add(leaf);
        }
    }
    leafGeo.dispose();

    // ---- 3. Asymmetric Hero Arms, Victory Spear (-X) & Arena Aegis Shield (+X) ----
    const armRY = L.torsoBaseY + L.torsoH * 0.76;
    const armRHand = [-0.68 * S, armRY + 0.54 * S, 0.36 * S];
    const armR = markNamedPart(makeMesh('statue_arm_right', makeTaperedTube([
        [-0.32 * S, armRY, 0.02 * S],
        [-0.56 * S, armRY + 0.16 * S, 0.18 * S],
        armRHand
    ], [0.125 * S, 0.105 * S, 0.088 * S], 12, 10), matStatue));
    const handR = makeMesh('statue_hand_right', makeSmoothBlob(0.10 * S, { wSeg: 8, hSeg: 6, amp: 0.06 }), matStatue);
    handR.position.set(armRHand[0], armRHand[1], armRHand[2]);
    animGroup.add(armR, handR);

    // Tall Victory Spear held vertically in right hand (bottom seated on pedestal abacus!)
    const spearX = armRHand[0];
    const spearZ = armRHand[2];
    const spearBaseY = L.pedTopY - 0.02 * S;
    const spearShaftH = 3.55 * S;
    const spearShaft = markNamedPart(makeMesh('statue_victory_spear_shaft', makeLatheProfile([
        [0, 0], [L.rSpear * 1.45, 0], [L.rSpear * 1.1, 0.14 * S],
        [L.rSpear, spearShaftH - 0.18 * S], [L.rSpear * 1.5, spearShaftH], [0, spearShaftH]
    ], 10), matGilt));
    spearShaft.position.set(spearX, spearBaseY, spearZ);

    const spearTipBaseY = spearBaseY + spearShaftH;
    const spearGuard = makeMesh('statue_spear_guard', makeRoundedBox(0.28 * S, 0.07 * S, 0.12 * S, 0.02 * S, 1, 2.5), matBronzeDark);
    spearGuard.position.set(spearX, spearTipBaseY + 0.02 * S, spearZ);
    const spearBlade = markNamedPart(makeMesh('statue_spear_blade', bakeConvexEdgeHighlight(makeDiamondBlade(0.68 * S, 0.11 * S, 0.17 * S, 0.048 * S, 0.28)), matGilt));
    spearBlade.position.set(spearX, spearTipBaseY + 0.04 * S, spearZ);
    const spearGem = makeMesh('statue_spear_gem', new THREE.OctahedronGeometry(0.075 * S, 0), matEmber, false);
    spearGem.position.set(spearX, spearTipBaseY + 0.18 * S, spearZ);
    animGroup.add(spearShaft, spearGuard, spearBlade, spearGem);

    // Left arm (+X) holding sculpted Arena Aegis Shield
    const armLHand = [0.56 * S, L.torsoBaseY + L.torsoH * 0.26, 0.28 * S];
    const armL = markNamedPart(makeMesh('statue_arm_left', makeTaperedTube([
        [0.32 * S, armRY, 0.02 * S],
        [0.54 * S, L.torsoBaseY + L.torsoH * 0.46, 0.08 * S],
        armLHand
    ], [0.125 * S, 0.105 * S, 0.088 * S], 12, 10), matStatue));
    const handL = makeMesh('statue_hand_left', makeSmoothBlob(0.095 * S, { wSeg: 8, hSeg: 6, amp: 0.06 }), matStatue);
    handL.position.set(armLHand[0], armLHand[1], armLHand[2]);
    animGroup.add(armL, handL);

    const shieldGroup = new THREE.Group();
    shieldGroup.name = 'statue_aegis_shield_grp';
    shieldGroup.position.set(armLHand[0] + 0.14 * S, armLHand[1] - 0.04 * S, armLHand[2] + 0.08 * S);
    shieldGroup.rotation.set(0.08, 0.58, -0.10);
    animGroup.add(shieldGroup);

    const shieldBodyGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rShield, -0.04 * S], [L.rShield, 0.02 * S],
        [L.rShield * 0.86, 0.07 * S], [L.rShield * 0.35, 0.12 * S], [0, 0.14 * S]
    ], 20);
    shieldBodyGeo.rotateX(Math.PI * 0.5);
    const shieldBody = markNamedPart(makeMesh('statue_aegis_shield', shieldBodyGeo, matBronzeDark));
    const shieldRimGeo = makeLatheProfile([
        [L.rShield * 0.88, -0.045 * S], [L.rShield * 1.04, -0.045 * S],
        [L.rShield * 1.04, 0.035 * S], [L.rShield * 0.88, 0.055 * S], [L.rShield * 0.88, -0.045 * S]
    ], 20);
    shieldRimGeo.rotateX(Math.PI * 0.5);
    const shieldRim = makeMesh('statue_aegis_rim', shieldRimGeo, matGilt);
    shieldGroup.add(shieldBody, shieldRim);

    const matShieldCrest = makeCanvasDecal('mat_arena_shield_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.bronzeDark, primaryColor: pal.gilt, accentColor: pal.drape });
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.32, metalness: 0.38 });
    mountSurfaceDecal('statue_shield_emblem', shieldBody, matShieldCrest, [L.rShield * 1.56, L.rShield * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: shieldGroup
    });

    // ---- 4. Monumental Swept Feathered Wings (3-Tier Sculpted Plumage) ----
    const wingHubY = L.torsoBaseY + L.torsoH * 0.68;
    const wingHub = markNamedPart(makeMesh('statue_wing_scapula_hub', makeRoundedBox(0.56 * S, 0.36 * S, 0.24 * S, 0.06 * S, 2, 2.5), matGilt));
    wingHub.position.set(0, wingHubY, -0.22 * S);
    animGroup.add(wingHub);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const archPts = [
            [sgn * 0.20 * S, wingHubY, -0.22 * S],
            [sgn * (0.24 * S + L.wingSpan * 0.34), wingHubY + L.wingLift * 0.52, -0.34 * S],
            [sgn * (0.24 * S + L.wingSpan * 0.72), wingHubY + L.wingLift * 0.92, -0.48 * S],
            [sgn * (0.24 * S + L.wingSpan * 1.0), wingHubY + L.wingLift * 0.68, -0.60 * S]
        ];
        const wingArch = markNamedPart(makeMesh(`statue_wing_arch_${tag}`, makeTaperedTube(archPts, [0.11 * S, 0.095 * S, 0.075 * S, 0.042 * S], 14, 8), matGilt));
        animGroup.add(wingArch);

        // Tier 1: 7 Primary flight feathers fanned along outer arch
        for (let pi = 0; pi < 7; pi++) {
            const u = pi / 6;
            const px = sgn * (0.24 * S + L.wingSpan * (0.38 + u * 0.60));
            const py = wingHubY + L.wingLift * (0.56 + Math.sin(u * Math.PI * 0.72) * 0.36);
            const pz = -0.36 * S - u * 0.22 * S;
            const fLen = (1.18 + u * 0.52) * S * (0.85 + 0.15 * L.wingSpanRatio);
            const fGeo = makeFeatherGeo(fLen, 0.23 * S, 0.036 * S, {
                segL: 5, ringPts: 6, droop: 0.08 * S, curveX: sgn * 0.06 * S, side: tag, style: 'avian_organic'
            });
            const fMesh = makeMesh(`statue_wing_primary_${tag}_${pi + 1}`, fGeo, matStatue);
            fMesh.position.set(px, py, pz);
            fMesh.rotation.set(Math.PI * 0.46 - u * 0.18, sgn * (0.42 + u * 0.32), sgn * (-0.34 - u * 0.42));
            animGroup.add(fMesh);
        }

        // Tier 2: 6 Secondary feathers tucked cleanly behind primaries (offset in Z for zero Z-fighting)
        for (let si = 0; si < 6; si++) {
            const u = si / 5;
            const sxPos = sgn * (0.22 * S + L.wingSpan * (0.14 + u * 0.48));
            const syPos = wingHubY + L.wingLift * (0.14 + u * 0.54);
            const szPos = -0.31 * S - u * 0.14 * S;
            const sLen = (0.78 + u * 0.34) * S * (0.85 + 0.15 * L.wingSpanRatio);
            const sGeo = makeFeatherGeo(sLen, 0.21 * S, 0.032 * S, {
                segL: 5, ringPts: 6, droop: 0.05 * S, side: tag, style: 'avian_organic'
            });
            const sMesh = makeMesh(`statue_wing_secondary_${tag}_${si + 1}`, sGeo, matStatue);
            sMesh.position.set(sxPos, syPos, szPos);
            sMesh.rotation.set(Math.PI * 0.48 - u * 0.12, sgn * (0.28 + u * 0.22), sgn * (-0.18 - u * 0.24));
            animGroup.add(sMesh);
        }

        // Tier 3: 4 Gilded upper coverts accentuating the wing shoulder silhouette
        for (let ci = 0; ci < 4; ci++) {
            const u = ci / 3;
            const cxPos = sgn * (0.22 * S + L.wingSpan * (0.16 + u * 0.46));
            const cyPos = wingHubY + L.wingLift * (0.24 + u * 0.52);
            const czPos = -0.26 * S - u * 0.13 * S;
            const cGeo = makeFeatherGeo((0.46 + u * 0.18) * S, 0.18 * S, 0.028 * S, {
                segL: 4, ringPts: 6, droop: 0.03 * S, side: tag, style: 'avian_organic'
            });
            const cMesh = makeMesh(`statue_wing_covert_${tag}_${ci + 1}`, cGeo, matGilt);
            cMesh.position.set(cxPos, cyPos, czPos);
            cMesh.rotation.set(Math.PI * 0.44 - u * 0.14, sgn * (0.24 + u * 0.26), sgn * (-0.22 - u * 0.26));
            animGroup.add(cMesh);
        }
    }

    // ---- 5. Optional Corner Bronze Braziers & Asymmetric Arena Banner ----
    if (L.hasBraziersAndBanner) {
        const standGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.19 * S, 0.08 * S], [0.11 * S, 0.16 * S],
            [0.095 * S, 0.54 * S], [0.16 * S, 0.62 * S], [0, 0.62 * S]
        ], 12);
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.30 * S, 0.14 * S], [0.32 * S, 0.22 * S],
            [0.26 * S, 0.22 * S], [0.18 * S, 0.09 * S], [0, 0.09 * S]
        ], 14);
        const emberGeo = makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0 });
        const flameGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 8, amp: 0.16, scaleX: 0.82, scaleY: 1.85, scaleZ: 0.82 });

        for (const [bi, rx, rz] of [
            [1, -0.84, 0.84], [2, 0.84, 0.84], [3, -0.84, -0.84], [4, 0.84, -0.84]
        ]) {
            const stand = makeMesh(`arena_brazier_stand_${bi}`, standGeo, matBronzeDark);
            placeOnPlinth(stand, step1, { xRatio: rx, zRatio: rz, margin: 0.16 * S, embed: 0.03 * S });
            const bx = stand.position.x, bz = stand.position.z, by = stand.position.y + 0.58 * S;
            const bowl = makeMesh(`arena_brazier_bowl_${bi}`, bowlGeo, matGilt);
            bowl.position.set(bx, by, bz);
            const ember = makeMesh(`arena_brazier_ember_${bi}`, emberGeo, matEmber, false);
            ember.position.set(bx, by + 0.15 * S, bz);
            const flame = makeMesh(`arena_brazier_flame_${bi}`, flameGeo, matEmber, false);
            flame.position.set(bx, by + 0.30 * S, bz);
            animGroup.add(stand, bowl, ember, flame);
        }
        standGeo.dispose(); bowlGeo.dispose(); emberGeo.dispose(); flameGeo.dispose();

        // Hero asymmetric arena banner draped from the right (-X) flank of the pedestal
        const banY = corniceY - 0.16 * S;
        const banX = -(L.shaftW * 0.5 + 0.34 * S);
        makeStrutBetween('arena_banner_arm', [-(L.shaftW * 0.44), banY, 0], [banX - 0.12 * S, banY, 0], 0.032 * S, matBronzeDark, { parent: animGroup, embed: 0.04 * S });
        const banBar = makeMesh('arena_banner_crossbar', makeRoundedBox(0.06 * S, 0.06 * S, 0.86 * S, 0.02 * S, 1, 2.5), matGilt);
        banBar.position.set(banX, banY, 0);
        const banGeo = makeSubdividedSheet(0.74 * S, Math.min(1.22 * S, L.shaftH * 0.82), 0.03 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.88,
            curveZ: 0.06 * S, pleatAmp: 0.025 * S, pleatCount: 3, centered: false
        });
        banGeo.rotateY(-Math.PI * 0.5);
        const banCloth = markNamedPart(makeMesh('arena_flank_banner', banGeo, matDrape));
        banCloth.position.set(banX, banY - 0.03 * S, 0);
        animGroup.add(banBar, banCloth);
    }

    // ---- 6. Mandatory Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.step1H, L.step1D * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.crownTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', animGroup, [spearX, spearTipBaseY + 0.72 * S, spearZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addCollider({
        name: 'col_statue_pedestal', type: 'box', parentNode: animGroup,
        center: [0, L.pedTopY * 0.5, 0],
        halfExtents: [L.step1W * 0.5, L.pedTopY * 0.5, L.step1D * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_statue_figure', type: 'box', parentNode: animGroup,
        center: [0, L.pedTopY + L.statueH * 0.52, -0.08 * S],
        halfExtents: [L.wingSpan * 0.92, L.statueH * 0.56, 0.82 * S],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}