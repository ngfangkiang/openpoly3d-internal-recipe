// Asset: card_squirrel_carving | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Sculpted wooden squirrel totem carving with tiered pedestal, held acorn, optional tabletop card arch & rune inlay.
export const meta = {
    id: 'card_squirrel_carving',
    name: 'Card Squirrel Carving',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_token', 'tabletop_totem'],
    sceneTags: ['boardgame', 'card', 'squirrel', 'carving', 'woodcraft', 'totem', 'tabletop', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        woodStyle: { type: 'select', group: 'style', default: 'walnut', options: ['walnut', 'birch', 'ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        carvingHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasCardArch: { type: 'boolean', group: 'structure', default: true },
        hasRuneInlay: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Card Totem', values: { woodStyle: 'walnut', accentColor: '', carvingHeight: 1.0, hasCardArch: true, hasRuneInlay: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Birch Pawn', values: { woodStyle: 'birch', accentColor: '', carvingHeight: 0.85, hasCardArch: false, hasRuneInlay: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Guild Carving', values: { woodStyle: 'walnut', accentColor: '#FF9E2C', carvingHeight: 1.20, hasCardArch: true, hasRuneInlay: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Runic Ebony Totem', values: { woodStyle: 'ebony', accentColor: '#00E5FF', carvingHeight: 1.05, hasCardArch: true, hasRuneInlay: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Freeform Squirrel Idol', values: { woodStyle: 'birch', accentColor: '#FF3B6B', carvingHeight: 1.10, hasCardArch: false, hasRuneInlay: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_wolf_totem', 'carved_acorn_token', 'tabletop_card_stand', 'brass_dice_cup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob,
        makeTaperedTube, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodStyle = pick(options.woodStyle, ['walnut', 'birch', 'ebony'], 'walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carvingHeight = clamp(options.carvingHeight, 0.85, 1.20, 1.0);
    const hasCardArch = options.hasCardArch !== undefined ? Boolean(options.hasCardArch) : true;
    const hasRuneInlay = options.hasRuneInlay !== undefined ? Boolean(options.hasRuneInlay) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ woodStyle, accentColor, carvingHeight, hasCardArch, hasRuneInlay, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        walnut: { wood: '#9C6B3F', belly: '#DFC39D', dark: '#5A3A22', brass: '#D4A24C', accent: '#FF9E2C', cardBg: '#F4E8D1' },
        birch: { wood: '#C9A276', belly: '#F5E7CE', dark: '#7A5434', brass: '#C89B4B', accent: '#3B8C5A', cardBg: '#FAF2E1' },
        ebony: { wood: '#4A4346', belly: '#8C7E76', dark: '#2E2A2D', brass: '#D8B464', accent: '#00E5FF', cardBg: '#E6DEC8' }
    };
    const pal = PALETTES[woodStyle] || PALETTES.walnut;
    const runeHex = resolveHex(accentColor, pal.accent);

    const hMul = carvingHeight;
    const rPlinth = 0.145 * S;
    const plinthH1 = 0.036 * S;
    const plinthH2 = 0.026 * S;
    const plinthTopY = plinthH1 + plinthH2;
    const bodyH = 0.145 * S * hMul;
    const rTorso = 0.068 * S;
    const torsoZ = 0.018 * S;
    const headY = plinthTopY + bodyH + 0.042 * S * hMul;
    const rHead = 0.056 * S;
    const headZ = torsoZ + 0.014 * S;
    const cardW = 0.225 * S;
    const cardH = 0.315 * S * hMul;
    const cardD = 0.018 * S;
    const cardArchZ = -0.132 * S;
    const totalH = Math.max(headY + rHead * 1.45, hasCardArch ? plinthTopY + cardH : headY + rHead * 1.45);

    const L = strictLayout({
        S, hMul, rPlinth, plinthH1, plinthH2, plinthTopY,
        bodyH, rTorso, torsoZ, headY, rHead, headZ,
        cardW, cardH, cardD, cardArchZ, totalH,
        rAcorn: 0.026 * S, rEye: 0.012 * S
    });

    const matWood = makeMat('mat_wood_primary', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matBelly = makeMat('mat_wood_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.70, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matDark = makeMat('mat_wood_dark', 'primary_surface', {
        color: pal.dark, roughness: 0.82, metalness: 0.02, microKind: 'bark', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matEye = makeMat('mat_eye_gloss', 'glass_clear', {
        color: '#1E1A1D', roughness: 0.10, metalness: 0.14, clearcoat: 0.85, clearcoatRoughness: 0.08
    });
    const matCardStock = makeMat('mat_card_parchment', 'cloth_accent', {
        color: pal.cardBg, roughness: 0.86, metalness: 0.0, microKind: 'cloth', aoMode: 'warm'
    });
    const matRune = makeMat('mat_rune_core', 'emissive_core', {
        color: runeHex, roughness: 0.16, metalness: 0.10,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.25,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCardDecal = makeCanvasDecal('mat_decal_card', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3A22';
        ctx.lineWidth = 14;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 5;
        ctx.strokeRect(38, 38, w - 76, h - 76);

        ctx.fillStyle = '#5A3A22';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('SQUIRREL', w * 0.5, 96, w - 120);

        ctx.fillStyle = '#9C6B3F';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, 72, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.stroke();

        ctx.fillStyle = '#5A3A22';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.40, 34, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = '#DFC39D';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.46, 26, 30, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#5A3A22';
        ctx.font = 'bold 44px Georgia, serif';
        ctx.textAlign = 'left';
        ctx.fillText('1', 62, h - 58, 60);
        ctx.textAlign = 'right';
        ctx.fillText('1', w - 62, h - 58, 60);
        ctx.textAlign = 'center';
        ctx.font = 'bold 26px Georgia, serif';
        ctx.fillText('WOODLAND TOTEM', w * 0.5, h - 62, w - 180);
    }, { width: 512, height: 512, roughness: 0.74, metalness: 0.02, transparent: true, alphaTest: 0.15 });

    const matSigilDecal = makeCanvasDecal('mat_decal_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3A2618';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.47, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.72, h * 0.50);
        ctx.lineTo(w * 0.5, h * 0.78);
        ctx.lineTo(w * 0.28, h * 0.50);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256, height: 256, clipCircle: true, transparent: true, alphaTest: 0.15,
        roughness: 0.36, metalness: 0.16,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.10 : 0.15,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.15,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodStyle] || PALETTES.walnut;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_wood_primary) matByName.mat_wood_primary.color.set(p.wood);
        if (matByName.mat_wood_belly) matByName.mat_wood_belly.color.set(p.belly);
        if (matByName.mat_wood_dark) matByName.mat_wood_dark.color.set(p.dark);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_card_parchment) matByName.mat_card_parchment.color.set(p.cardBg);
        if (matByName.mat_rune_core) {
            matByName.mat_rune_core.color.set(g);
            setDayEmissive(matByName.mat_rune_core, g, 0.25);
            setNightEmissive(matByName.mat_rune_core, g, 1.45);
        }
        if (matByName.mat_decal_sigil) {
            setDayEmissive(matByName.mat_decal_sigil, g, 0.15);
            setNightEmissive(matByName.mat_decal_sigil, g, 1.10);
        }
    });

    // --- 1. Tiered Carved Octagonal Plinth ---
    const plinthBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth, L.plinthH1 * 0.72],
        [L.rPlinth * 0.90, L.plinthH1], [0, L.plinthH1]
    ], 8));
    const plinthBase = markNamedPart(makeMesh('plinth_base_tier', plinthBaseGeo, matDark));
    plinthBase.rotation.y = Math.PI / 8;
    animGroup.add(plinthBase);
    plinthBaseGeo.dispose();

    const plinthTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH1 - 0.008 * S], [L.rPlinth * 0.84, L.plinthH1 - 0.008 * S],
        [L.rPlinth * 0.82, L.plinthTopY - 0.004 * S], [L.rPlinth * 0.74, L.plinthTopY],
        [0, L.plinthTopY]
    ], 8));
    const plinthTop = markNamedPart(makeMesh('plinth_top_deck', plinthTopGeo, matWood));
    plinthTop.rotation.y = Math.PI / 8;
    animGroup.add(plinthTop);
    plinthTopGeo.dispose();

    // --- 2. Sculpted Wooden Squirrel Body ---
    const torsoBotY = L.plinthTopY - 0.010 * S;
    const torsoGeo = makeLatheProfile([
        [0, torsoBotY],
        [L.rTorso * 0.82, torsoBotY + 0.008 * S],
        [L.rTorso * 1.06, torsoBotY + L.bodyH * 0.32],
        [L.rTorso * 0.94, torsoBotY + L.bodyH * 0.68],
        [L.rTorso * 0.68, torsoBotY + L.bodyH * 0.94],
        [L.rTorso * 0.56, torsoBotY + L.bodyH + 0.014 * S],
        [0, torsoBotY + L.bodyH + 0.016 * S]
    ], 16, [0.95, 1.0, 1.08]);
    const torsoMesh = markNamedPart(makeMesh('squirrel_torso', torsoGeo, matWood));
    torsoMesh.position.set(0, 0, L.torsoZ);
    animGroup.add(torsoMesh);
    torsoGeo.dispose();

    const bellyGeo = makeSmoothBlob(L.rTorso * 0.66, {
        wSeg: 14, hSeg: 12, amp: 0.02, freq: 2.2,
        scaleX: 0.84, scaleY: 1.24 * hMul, scaleZ: 0.54, seed: 11
    });
    const bellyMesh = makeMesh('squirrel_belly_inlay', bellyGeo, matBelly);
    bellyMesh.position.set(0, torsoBotY + L.bodyH * 0.48, L.torsoZ + L.rTorso * 0.68);
    animGroup.add(bellyMesh);
    bellyGeo.dispose();

    const haunchGeo = makeSmoothBlob(L.rTorso * 0.56, {
        wSeg: 12, hSeg: 10, amp: 0.03, freq: 2.4, scaleX: 0.78, scaleY: 1.06, scaleZ: 1.15, seed: 23
    });
    const footGeo = makeRoundedBox(0.034 * S, 0.022 * S, 0.058 * S, 0.008 * S, 2, 2.35);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const haunch = makeMesh(`squirrel_haunch_${side}`, haunchGeo, matWood);
        haunch.position.set(sgn * L.rTorso * 0.66, torsoBotY + L.bodyH * 0.28, L.torsoZ - 0.006 * S);
        haunch.rotation.set(0.14, sgn * 0.18, -sgn * 0.10);
        animGroup.add(haunch);

        const foot = makeMesh(`squirrel_hind_paw_${side}`, footGeo, matDark);
        foot.position.set(sgn * L.rTorso * 0.62, L.plinthTopY + 0.007 * S, L.torsoZ + 0.044 * S);
        foot.rotation.y = sgn * 0.22;
        animGroup.add(foot);
    }
    haunchGeo.dispose();
    footGeo.dispose();

    // --- 3. Sculpted Squirrel Head, Snout, Ears & Glossy Bead Eyes ---
    const headGeo = makeSmoothBlob(L.rHead, {
        wSeg: 16, hSeg: 14, amp: 0.025, freq: 2.0, scaleX: 1.04, scaleY: 0.96, scaleZ: 1.10, seed: 37
    });
    const headMesh = markNamedPart(makeMesh('squirrel_head', headGeo, matWood));
    headMesh.position.set(0, L.headY, L.headZ);
    animGroup.add(headMesh);
    headGeo.dispose();

    const snoutGeo = makeSmoothBlob(L.rHead * 0.54, {
        wSeg: 12, hSeg: 10, amp: 0.02, freq: 2.5, scaleX: 0.94, scaleY: 0.78, scaleZ: 1.12, seed: 41
    });
    const snoutMesh = makeMesh('squirrel_snout', snoutGeo, matBelly);
    snoutMesh.position.set(0, L.headY - 0.010 * S, L.headZ + L.rHead * 0.82);
    animGroup.add(snoutMesh);
    snoutGeo.dispose();

    const noseGeo = makeRoundedBox(0.018 * S, 0.013 * S, 0.014 * S, 0.005 * S, 2, 2.5);
    const noseMesh = makeMesh('squirrel_nose', noseGeo, matDark);
    noseMesh.position.set(0, L.headY - 0.002 * S, L.headZ + L.rHead * 1.28);
    animGroup.add(noseMesh);
    noseGeo.dispose();

    const cheekGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.05, scaleY: 0.85, scaleZ: 0.80, seed: 53 });
    const eyeGeo = new THREE.SphereGeometry(L.rEye, 12, 10);
    const bezelGeo = new THREE.TorusGeometry(L.rEye * 1.06, 0.0024 * S, 8, 16);
    const earOuterPts = [
        [-0.016 * S, 0], [0.014 * S, 0.030 * S],
        [0.003 * S, 0.056 * S], [-0.005 * S, 0.054 * S], [-0.015 * S, 0.028 * S]
    ];
    const earOuterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earOuterPts, 0.014 * S, 0.0035 * S, { axis: 'z', bevelSegments: 2 }));
    const earInnerPts = [
        [-0.009 * S, 0.006 * S], [0.009 * S, 0.006 * S], [0.007 * S, 0.026 * S],
        [0, 0.042 * S], [-0.008 * S, 0.025 * S]
    ];
    const earInnerGeo = makeBeveledExtrude(earInnerPts, 0.006 * S, 0.0018 * S, { axis: 'z', bevelSegments: 1 });

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const cheek = makeMesh(`squirrel_cheek_${side}`, cheekGeo, matBelly);
        cheek.position.set(sgn * L.rHead * 0.66, L.headY - 0.014 * S, L.headZ + L.rHead * 0.56);
        animGroup.add(cheek);

        const eyePos = [sgn * L.rHead * 0.58, L.headY + 0.010 * S, L.headZ + L.rHead * 0.82];
        const eye = makeMesh(`squirrel_eye_${side}`, eyeGeo, matEye);
        eye.position.set(eyePos[0], eyePos[1], eyePos[2]);
        animGroup.add(eye);

        const bezel = makeMesh(`squirrel_eye_bezel_${side}`, bezelGeo, matBrass);
        bezel.position.set(eyePos[0] * 0.98, eyePos[1], eyePos[2] - 0.002 * S);
        bezel.rotation.y = sgn * 0.52;
        animGroup.add(bezel);

        const earTilt = (side === 'l' ? 0.14 : -0.22) + (rand() - 0.5) * 0.04;
        const ear = makeMesh(`squirrel_ear_${side}`, earOuterGeo, matWood);
        ear.position.set(sgn * L.rHead * 0.58, L.headY + L.rHead * 0.62, L.headZ - 0.012 * S);
        ear.rotation.set(-0.12, sgn * 0.24, -sgn * 0.18 + earTilt * 0.35);
        animGroup.add(ear);

        const earIn = makeMesh(`squirrel_ear_inlay_${side}`, earInnerGeo, matBelly);
        earIn.position.set(sgn * L.rHead * 0.57, L.headY + L.rHead * 0.62, L.headZ - 0.004 * S);
        earIn.rotation.copy(ear.rotation);
        animGroup.add(earIn);
    }
    cheekGeo.dispose();
    eyeGeo.dispose();
    bezelGeo.dispose();
    earOuterGeo.dispose();
    earInnerGeo.dispose();

    // --- 4. Clasped Forepaws & Held Carved Acorn ---
    const acornY = torsoBotY + L.bodyH * 0.66;
    const acornZ = L.torsoZ + L.rTorso * 1.18;
    const acornNutGeo = makeLatheProfile([
        [0, -L.rAcorn * 1.15],
        [L.rAcorn * 0.65, -L.rAcorn * 0.72],
        [L.rAcorn * 0.98, 0],
        [L.rAcorn * 0.90, L.rAcorn * 0.45],
        [0, L.rAcorn * 0.50]
    ], 14);
    const acornNut = markNamedPart(makeMesh('held_acorn_nut', acornNutGeo, matBelly));
    acornNut.position.set(0, acornY, acornZ);
    acornNut.rotation.x = 0.22;
    animGroup.add(acornNut);
    acornNutGeo.dispose();

    const acornCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.rAcorn * 0.28],
        [L.rAcorn * 1.12, L.rAcorn * 0.34],
        [L.rAcorn * 1.02, L.rAcorn * 0.74],
        [L.rAcorn * 0.42, L.rAcorn * 0.96],
        [0, L.rAcorn * 0.98]
    ], 14));
    const acornCap = makeMesh('held_acorn_cap', acornCapGeo, matDark);
    acornCap.position.copy(acornNut.position);
    acornCap.rotation.copy(acornNut.rotation);
    animGroup.add(acornCap);
    acornCapGeo.dispose();

    const stemGeo = makeTaperedTube([
        [0, L.rAcorn * 0.88, 0], [0.004 * S, L.rAcorn * 1.28, -0.002 * S], [0.008 * S, L.rAcorn * 1.48, -0.005 * S]
    ], [0.0045 * S, 0.0038 * S, 0.0028 * S], 6, 6);
    const acornStem = makeMesh('held_acorn_stem', stemGeo, matBrass);
    acornStem.position.copy(acornNut.position);
    acornStem.rotation.copy(acornNut.rotation);
    animGroup.add(acornStem);
    stemGeo.dispose();

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const armPts = [
            [sgn * L.rTorso * 0.78, torsoBotY + L.bodyH * 0.78, L.torsoZ + 0.012 * S],
            [sgn * L.rTorso * 0.62, acornY - 0.004 * S, acornZ - 0.022 * S],
            [sgn * L.rAcorn * 0.92, acornY + 0.002 * S, acornZ + 0.004 * S]
        ];
        const armGeo = makeTaperedTube(armPts, [0.019 * S, 0.016 * S, 0.013 * S], 10, 8, { capEnds: true });
        animGroup.add(makeMesh(`squirrel_forepaw_${side}`, armGeo, matWood));
        armGeo.dispose();
    }

    // --- 5. Sweeping Sculpted Wooden Squirrel Tail (Back-3/4 Focal Mass) ---
    const tailPts = [
        [0, torsoBotY + 0.032 * S, L.torsoZ - L.rTorso * 0.62],
        [0, torsoBotY + 0.048 * S, -0.068 * S],
        [0.004 * S, torsoBotY + L.bodyH * 0.65, -0.088 * S],
        [0.008 * S, L.headY + 0.010 * S, -0.084 * S],
        [0.005 * S, L.headY + L.rHead * 0.95, -0.056 * S],
        [0.002 * S, L.headY + L.rHead * 0.62, -0.036 * S]
    ];
    const tailRadii = [0.024 * S, 0.030 * S, 0.035 * S, 0.036 * S, 0.028 * S, 0.015 * S];
    const tailGeo = makeTaperedTube(tailPts, tailRadii, 18, 10, { profile: 'round', capEnds: true });
    animGroup.add(markNamedPart(makeMesh('squirrel_carved_tail', tailGeo, matWood)));
    tailGeo.dispose();

    const tailCrestPts = [
        [0, torsoBotY + 0.058 * S, -0.072 * S],
        [0.005 * S, torsoBotY + L.bodyH * 0.72, -0.094 * S],
        [0.008 * S, L.headY + 0.025 * S, -0.086 * S],
        [0.005 * S, L.headY + L.rHead * 0.88, -0.058 * S]
    ];
    const tailCrestGeo = makeTaperedTube(tailCrestPts, [0.014 * S, 0.020 * S, 0.018 * S, 0.011 * S], 12, 8, { profile: 'd_trim', capEnds: true });
    animGroup.add(makeMesh('squirrel_tail_ridge_inlay', tailCrestGeo, matBelly));
    tailCrestGeo.dispose();

    // --- 6. Optional Tabletop Card Arch Backplate (`hasCardArch`) ---
    if (hasCardArch) {
        const slotBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.88, 0.034 * S, 0.044 * S, 0.006 * S, 2, 2.3));
        const slotBlock = makeMesh('card_slot_bracket', slotBlockGeo, matDark);
        slotBlock.position.set(0, L.plinthTopY + 0.006 * S, L.cardArchZ + 0.006 * S);
        animGroup.add(slotBlock);
        slotBlockGeo.dispose();

        const archCenterY = L.plinthTopY + L.cardH * 0.5 - 0.008 * S;
        const archGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.010 * S, 2, 2.4));
        const archMesh = markNamedPart(makeMesh('card_arch_frame', archGeo, matDark));
        archMesh.position.set(0, archCenterY, L.cardArchZ);
        animGroup.add(archMesh);
        archGeo.dispose();

        const cardWInner = L.cardW - 0.026 * S;
        const cardHInner = L.cardH - 0.026 * S;
        const cardSlabGeo = makeRoundedBox(cardWInner, cardHInner, 0.008 * S, 0.004 * S, 1, 2.2);
        const cardSlab = markNamedPart(makeMesh('card_parchment_face', cardSlabGeo, matCardStock));
        cardSlab.position.set(0, archCenterY, L.cardArchZ + L.cardD * 0.5 + 0.002 * S);
        animGroup.add(cardSlab);
        cardSlabGeo.dispose();

        mountSurfaceDecal('card_front_artwork', cardSlab, matCardDecal, [cardWInner * 0.94, cardHInner * 0.94], {
            face: '+z', surfaceOffset: 0.0042, parent: animGroup
        });

        const backBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.72, L.cardH * 0.76, 0.010 * S, 0.006 * S, 2, 2.3));
        const backBoss = makeMesh('card_back_medallion_plate', backBossGeo, matWood);
        backBoss.position.set(0, archCenterY, L.cardArchZ - L.cardD * 0.5 - 0.003 * S);
        animGroup.add(backBoss);
        backBossGeo.dispose();

        mountSurfaceDecal('card_back_sigil_decal', backBoss, matSigilDecal, [0.095 * S, 0.095 * S], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0042, parent: animGroup
        });

        const cornerStudGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
        for (const [ci, cx, cy] of [
            [1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]
        ]) {
            const stud = makeMesh(`card_corner_stud_${ci}`, cornerStudGeo, matBrass);
            stud.position.set(cx * (L.cardW * 0.5 - 0.014 * S), archCenterY + cy * (L.cardH * 0.5 - 0.014 * S), L.cardArchZ + L.cardD * 0.5 + 0.003 * S);
            animGroup.add(stud);
        }
        cornerStudGeo.dispose();
    }

    // --- 7. Optional Brass Rune Inlay, Neck Charm & Energy Core (`hasRuneInlay`) ---
    if (hasRuneInlay) {
        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPlinth * 0.80, L.plinthH1 - 0.004 * S],
            [L.rPlinth * 0.93, L.plinthH1 - 0.004 * S],
            [L.rPlinth * 0.93, L.plinthH1 + 0.008 * S],
            [L.rPlinth * 0.80, L.plinthH1 + 0.008 * S]
        ], 8));
        const brassRing = markNamedPart(makeMesh('plinth_brass_inlay_ring', ringGeo, matBrass));
        brassRing.rotation.y = Math.PI / 8;
        animGroup.add(brassRing);
        ringGeo.dispose();

        const medBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.018 * S, 0.006 * S, 2, 2.3));
        const medBoss = markNamedPart(makeMesh('plinth_front_medallion', medBossGeo, matBrass));
        medBoss.position.set(0, L.plinthH1 * 0.78, L.rPlinth * 0.88);
        animGroup.add(medBoss);
        medBossGeo.dispose();

        mountSurfaceDecal('plinth_sigil_decal', medBoss, matSigilDecal, [0.036 * S, 0.036 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0042, parent: animGroup
        });

        const cordPts = [];
        const cordY = torsoBotY + L.bodyH * 0.92;
        const rCord = L.rTorso * 0.70;
        for (let k = 0; k <= 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            cordPts.push([Math.cos(a) * rCord, cordY - Math.sin(a) * 0.006 * S, L.torsoZ + Math.sin(a) * rCord * 1.04]);
        }
        const cordGeo = makeTaperedTube(cordPts, 0.0055 * S, 16, 6, { closed: true });
        animGroup.add(makeMesh('squirrel_neck_cord', cordGeo, matDark));
        cordGeo.dispose();

        const charmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
        const charm = makeMesh('squirrel_asymmetric_charm', charmGeo, matBrass);
        charm.position.set(L.rTorso * 0.62, cordY - 0.014 * S, L.torsoZ + L.rTorso * 0.42);
        charm.rotation.z = -0.25;
        animGroup.add(charm);
        charmGeo.dispose();

        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.headY + 0.022 * S, L.headZ + L.rHead * 0.98], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-20, 20] }
        });
        const gemBezelGeo = new THREE.TorusGeometry(0.011 * S, 0.0028 * S, 8, 12);
        corePivot.add(makeMesh('forehead_rune_bezel', gemBezelGeo, matBrass));
        gemBezelGeo.dispose();

        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.0095 * S, 0));
        const gemMesh = markNamedPart(makeMesh('forehead_rune_gem', gemGeo, matRune, false));
        gemMesh.scale.set(0.85, 1.25, 0.62);
        corePivot.add(gemMesh);
        gemGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_carving_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}