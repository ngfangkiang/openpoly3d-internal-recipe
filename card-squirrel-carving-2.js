// Asset: card_squirrel_carving | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Hand-carved wooden squirrel tabletop card totem on a stepped brass-trimmed card plinth with optional carved card backdrop frame.
// Uses hybrid vinyl-chibi woodblock massing, recessed card decals, core_pivot rune medallion, and 5-tier PBR roughness separation.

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
    affordances: ['collectible_pickup', 'tabletop_piece', 'totem_carving'],
    sceneTags: ['boardgame', 'card', 'squirrel', 'carving', 'wood', 'totem', 'tabletop', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'warm_cedar', options: ['warm_cedar', 'dark_walnut', 'gilded_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        carvingHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasCardFrame: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cedar Squirrel Totem', values: { woodFinish: 'warm_cedar', accentColor: '', carvingHeight: 1.0, hasCardFrame: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Wood Figurine', values: { woodFinish: 'warm_cedar', accentColor: '', carvingHeight: 0.85, hasCardFrame: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Gilded Champion Card', values: { woodFinish: 'gilded_oak', accentColor: '#FF9E2C', carvingHeight: 1.20, hasCardFrame: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Runic Night Carving', values: { woodFinish: 'dark_walnut', accentColor: '#00E5FF', carvingHeight: 1.05, hasCardFrame: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Freestanding Walnut Carving', values: { woodFinish: 'dark_walnut', accentColor: '#FF3B6B', carvingHeight: 1.10, hasCardFrame: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['carved_wolf_card_totem', 'wooden_acorn_token_stack', 'brass_tabletop_card_stand', 'forest_deckbuilder_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeRecessedPanel, makeSmoothBlob, makeFaceted, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        mountPivotAtLocal, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['warm_cedar', 'dark_walnut', 'gilded_oak'], 'warm_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carvingHeight = clamp(options.carvingHeight, 0.85, 1.20, 1.0);
    const hasCardFrame = options.hasCardFrame !== undefined ? Boolean(options.hasCardFrame) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ woodFinish, accentColor, carvingHeight, hasCardFrame, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: woodFinish === 'gilded_oak' ? 'legendary' : woodFinish === 'dark_walnut' ? 'epic' : 'rare'
    });

    const PALETTES = {
        warm_cedar: {
            woodMain: '#A66E3E',
            woodDark: '#6A4223',
            woodLight: '#DFBE93',
            brass: '#D4A24C',
            rune: '#FF9E2C',
            eye: '#1D1815',
            ink: '#3E2514'
        },
        dark_walnut: {
            woodMain: '#6E4A30',
            woodDark: '#432A19',
            woodLight: '#C5A078',
            brass: '#C99646',
            rune: '#00E5FF',
            eye: '#141212',
            ink: '#2A180D'
        },
        gilded_oak: {
            woodMain: '#B98548',
            woodDark: '#7C5328',
            woodLight: '#F0D7B0',
            brass: '#E8BC55',
            rune: '#FF9E2C',
            eye: '#201912',
            ink: '#4A2E14'
        }
    };
    const pal = PALETTES[woodFinish] || PALETTES.warm_cedar;
    const runeHex = resolveHex(accentColor, pal.rune);

    const H = carvingHeight;
    const L = strictLayout({
        S,
        H,
        baseW: 0.29 * S,
        baseD: 0.28 * S,
        footH: 0.026 * S,
        deckH: 0.028 * S,
        plinthTopY: 0.054 * S,
        sqZ: 0.036 * S,
        bodyH: 0.145 * S * H,
        rTorso: 0.056 * S,
        rHead: 0.048 * S,
        headY: 0.054 * S + 0.145 * S * H + 0.034 * S,
        rEye: 0.0085 * S,
        rNose: 0.0075 * S,
        rAcorn: 0.024 * S,
        cardW: 0.245 * S,
        cardH: 0.340 * S * (0.90 + 0.10 * H),
        cardD: 0.022 * S,
        frameZ: -0.112 * S,
        coreY: 0.028 * S,
        coreZ: 0.140 * S
    });

    const matWoodMain = makeMat('mat_wood_main', 'wood_natural', {
        color: pal.woodMain,
        roughness: 0.74,
        metalness: 0.02,
        microKind: 'wood',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'warm'
    });
    const matWoodDark = makeMat('mat_wood_dark', 'secondary_trim', {
        color: pal.woodDark,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'wood',
        weathering: 'subtle',
        aoMode: 'warm'
    });
    const matWoodLight = makeMat('mat_wood_light', 'primary_surface', {
        color: pal.woodLight,
        roughness: 0.68,
        metalness: 0.02,
        microKind: 'wood',
        aoMode: 'warm'
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        weathering: 'subtle'
    });
    const matEye = makeMat('mat_bead_eye', 'stone_mineral', {
        color: pal.eye,
        roughness: 0.10,
        metalness: 0.14
    });
    const matRuneCore = makeMat('mat_rune_core', 'emissive_core', {
        color: runeHex,
        roughness: 0.16,
        metalness: 0.08,
        emissive: runeHex,
        emissiveIntensity: nightMode ? 1.38 : 0.26,
        dayEmissive: runeHex,
        dayEmissiveIntensity: 0.26,
        nightEmissive: runeHex,
        nightEmissiveIntensity: 1.38,
        nightUseAccent: true
    });

    const matPlinthDecal = makeCanvasDecal('mat_decal_plinth_title', (ctx, w, h) => {
        ctx.fillStyle = '#EBD2AE';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5A381D';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = '#B88438';
        ctx.lineWidth = 4;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#3B2110';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SQUIRREL', w * 0.5, h * 0.44, w - 76);
        ctx.font = 'bold 30px Georgia, serif';
        ctx.fillStyle = '#7A4820';
        ctx.fillText('0  /  1   •   TOTEM', w * 0.5, h * 0.74, w - 84);
    }, { width: 512, height: 192, roughness: 0.66, metalness: 0.04, transparent: false });

    const matCardFrontDecal = makeCanvasDecal('mat_decal_card_front', (ctx, w, h) => {
        ctx.fillStyle = '#E8CEA8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5C3A1E';
        ctx.lineWidth = 14;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.strokeStyle = '#B88438';
        ctx.lineWidth = 5;
        ctx.strokeRect(38, 38, w - 76, h - 76);
        // Subtle radial woodcut sunburst behind squirrel silhouette
        ctx.save();
        ctx.translate(w * 0.5, h * 0.48);
        ctx.strokeStyle = 'rgba(122, 74, 34, 0.24)';
        ctx.lineWidth = 4;
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(Math.cos(a) * 44, Math.sin(a) * 44);
            ctx.lineTo(Math.cos(a) * 190, Math.sin(a) * 190);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(0, 0, 148, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(138, 86, 38, 0.35)';
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.restore();
        // Corner acorn suit pips
        const drawPip = (px, py) => {
            ctx.save();
            ctx.translate(px, py);
            ctx.fillStyle = '#5A3519';
            ctx.beginPath();
            ctx.ellipse(0, 8, 16, 20, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#3C2210';
            ctx.beginPath();
            ctx.arc(0, -6, 18, Math.PI, 0);
            ctx.fill();
            ctx.restore();
        };
        drawPip(74, 84);
        drawPip(w - 74, 84);
        ctx.fillStyle = '#4A2B14';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WOODLAND DECK', w * 0.5, 84, w - 210);
    }, { width: 512, height: 640, roughness: 0.70, metalness: 0.04, transparent: false });

    const matCardBackDecal = makeCanvasDecal('mat_decal_card_back', (ctx, w, h) => {
        ctx.fillStyle = '#5B391E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 12;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.strokeStyle = '#9C6B3F';
        ctx.lineWidth = 4;
        ctx.strokeRect(40, 40, w - 80, h - 80);
        // Diamond woodcut lattice
        ctx.strokeStyle = 'rgba(212, 162, 76, 0.35)';
        ctx.lineWidth = 3;
        for (let y = 70; y < h - 70; y += 54) {
            for (let x = 70; x < w - 70; x += 54) {
                ctx.beginPath();
                ctx.moveTo(x, y - 20);
                ctx.lineTo(x + 20, y);
                ctx.lineTo(x, y + 20);
                ctx.lineTo(x - 20, y);
                ctx.closePath();
                ctx.stroke();
            }
        }
        // Central medallion
        ctx.fillStyle = '#432813';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 86, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.fillStyle = '#E8C57B';
        ctx.font = 'bold 40px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CARVED', w * 0.5, h * 0.46, 150);
        ctx.font = 'bold 28px Georgia, serif';
        ctx.fillText('TOTEM', w * 0.5, h * 0.55, 140);
    }, { width: 512, height: 640, roughness: 0.72, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.warm_cedar;
        const g = rHex(applied.accentColor, p.rune);
        if (matByName.mat_wood_main) matByName.mat_wood_main.color.set(p.woodMain);
        if (matByName.mat_wood_dark) matByName.mat_wood_dark.color.set(p.woodDark);
        if (matByName.mat_wood_light) matByName.mat_wood_light.color.set(p.woodLight);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_bead_eye) matByName.mat_bead_eye.color.set(p.eye);
        if (matByName.mat_rune_core) {
            matByName.mat_rune_core.color.set(g);
            setDayEmissive(matByName.mat_rune_core, g, 0.26);
            setNightEmissive(matByName.mat_rune_core, g, 1.38);
        }
    });

    // ---- 1. Stepped Carved Card Plinth ----
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.footH, L.baseD, 0.010 * S, 2, 2.3));
    const footMesh = markNamedPart(makeMesh('plinth_foot_base', footGeo, matWoodDark));
    footMesh.position.set(0, L.footH * 0.5, 0);
    animGroup.add(footMesh);
    footGeo.dispose();

    const deckW = L.baseW - 0.026 * S;
    const deckD = L.baseD - 0.026 * S;
    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(deckW, L.deckH, deckD, 0.009 * S, 2, 2.3));
    const deckMesh = markNamedPart(makeMesh('plinth_deck_tier', deckGeo, matWoodMain));
    deckMesh.position.set(0, L.footH + L.deckH * 0.5 - 0.003 * S, 0);
    animGroup.add(deckMesh);
    deckGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.012 * S, 0.009 * S, L.baseD - 0.012 * S, 0.004 * S, 2, 2.5));
    const bandMesh = makeMesh('plinth_brass_band', bandGeo, matBrass);
    bandMesh.position.set(0, L.footH + 0.002 * S, 0);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    // Front brass title plaque on plinth top front edge
    const titleW = 0.145 * S;
    const titleD = 0.044 * S;
    const titleGeo = bakeConvexEdgeHighlight(makeRoundedBox(titleW, 0.008 * S, titleD, 0.0025 * S, 1, 2.4));
    const titleMesh = markNamedPart(makeMesh('plinth_title_plate', titleGeo, matBrass));
    titleMesh.position.set(0, L.plinthTopY + 0.001 * S, deckD * 0.5 - titleD * 0.5 - 0.008 * S);
    animGroup.add(titleMesh);
    titleGeo.dispose();

    mountSurfaceDecal('decal_plinth_title', titleMesh, matPlinthDecal, [titleW * 0.90, titleD * 0.84], {
        face: '+y',
        surfaceOffset: 0.0045,
        parent: animGroup
    });

    // Corner brass studs on plinth deck
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    const rx = deckW * 0.5 - 0.018 * S;
    const rz = deckD * 0.5 - 0.018 * S;
    for (const [idx, sx, sz] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
        const riv = makeMesh(`plinth_corner_rivet_${idx}`, rivetGeo, matBrass);
        riv.position.set(sx * rx, L.plinthTopY + 0.001 * S, sz * rz);
        riv.scale.set(1, 0.58, 1);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // Front medallion bezel + energy core pivot
    const rBezel = 0.017 * S;
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [rBezel, 0], [rBezel * 1.06, 0.008 * S], [rBezel * 0.72, 0.011 * S], [rBezel * 0.62, 0.004 * S], [0, 0.004 * S]
    ], 14));
    const bezelMesh = makeMesh('plinth_sigil_bezel', bezelGeo, matBrass);
    bezelMesh.rotation.x = Math.PI * 0.5;
    bezelMesh.position.set(0, L.coreY, L.baseD * 0.5 - 0.003 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ + 0.003 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z' }
    });
    const gemRaw = new THREE.OctahedronGeometry(0.0095 * S, 0);
    const gemGeo = makeFaceted(gemRaw, true);
    const gemMesh = markNamedPart(makeMesh('plinth_sigil_gem', gemGeo, matRuneCore, false));
    gemMesh.scale.set(1.0, 1.15, 0.65);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // ---- 2. Hand-Carved Wooden Squirrel Figurine ----
    const sqBaseY = L.plinthTopY - 0.008 * S;
    const torsoGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rTorso * 0.88, 0],
        [L.rTorso * 1.08, L.bodyH * 0.28],
        [L.rTorso * 0.96, L.bodyH * 0.62],
        [L.rTorso * 0.74, L.bodyH * 0.88],
        [L.rTorso * 0.52, L.bodyH],
        [0, L.bodyH + 0.006 * S]
    ], 16, [1.0, 1.0, 0.94]));
    const torsoMesh = markNamedPart(makeMesh('squirrel_torso', torsoGeo, matWoodMain));
    torsoMesh.position.set(0, sqBaseY, L.sqZ);
    animGroup.add(torsoMesh);
    torsoGeo.dispose();

    const bellyGeo = makeSmoothBlob(L.rTorso * 0.72, { wSeg: 12, hSeg: 10, amp: 0.03, freq: 2.2, scaleX: 0.88, scaleY: 1.25 * H, scaleZ: 0.52, seed: 11 });
    const bellyMesh = makeMesh('squirrel_belly_patch', bellyGeo, matWoodLight);
    bellyMesh.position.set(0, sqBaseY + L.bodyH * 0.44, L.sqZ + L.rTorso * 0.62);
    animGroup.add(bellyMesh);
    bellyGeo.dispose();

    // Seated haunches + splayed hind paws
    const haunchGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.036 * S, { wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.0, scaleX: 0.84, scaleY: 1.12, scaleZ: 1.18, seed: 17 }));
    const pawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.017 * S, 0.052 * S, 0.007 * S, 2, 2.3));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const haunch = makeMesh(`squirrel_haunch_${side}`, haunchGeo, matWoodMain);
        haunch.position.set(sgn * 0.046 * S, sqBaseY + 0.036 * S, L.sqZ - 0.004 * S);
        haunch.rotation.y = sgn * 0.18;
        animGroup.add(haunch);

        const paw = makeMesh(`squirrel_hind_paw_${side}`, pawGeo, matWoodDark);
        paw.position.set(sgn * 0.048 * S, L.plinthTopY + 0.005 * S, L.sqZ + 0.030 * S);
        paw.rotation.y = sgn * 0.28;
        animGroup.add(paw);
    }
    haunchGeo.dispose();
    pawGeo.dispose();

    // Carved head with slight lively tilt
    const headTiltZ = (rand() - 0.5) * 0.07;
    const headGeo = bakeConvexEdgeHighlight(makeSmoothBlob(L.rHead, { wSeg: 16, hSeg: 14, amp: 0.03, freq: 2.2, scaleX: 1.08, scaleY: 0.96, scaleZ: 1.06, seed: 23 }));
    const headMesh = markNamedPart(makeMesh('squirrel_head', headGeo, matWoodMain));
    headMesh.position.set(0, L.headY, L.sqZ + 0.010 * S);
    headMesh.rotation.set(0.04, 0, headTiltZ);
    animGroup.add(headMesh);
    headGeo.dispose();

    // Snout, chubby whittled cheeks, nose, eyes, brows
    const snoutGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 1.12, scaleY: 0.84, scaleZ: 1.24, seed: 29 }));
    const snoutMesh = makeMesh('squirrel_snout', snoutGeo, matWoodLight);
    snoutMesh.position.set(0, L.headY - 0.009 * S, L.sqZ + 0.056 * S);
    animGroup.add(snoutMesh);
    snoutGeo.dispose();

    const cheekGeo = makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 1.05, scaleY: 0.92, scaleZ: 0.92, seed: 31 });
    const eyeGeo = new THREE.SphereGeometry(L.rEye, 10, 8);
    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.0055 * S, 0.008 * S, 0.002 * S, 1, 2.2));
    const earGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.015 * S, 0.004 * S], [0.017 * S, 0.018 * S], [0.010 * S, 0.038 * S], [0.004 * S, 0.048 * S], [0, 0.051 * S]
    ], 10, [0.92, 1.0, 0.56]));
    const earTuftGeo = makeLatheProfile([
        [0, 0], [0.008 * S, 0.004 * S], [0.009 * S, 0.016 * S], [0.004 * S, 0.030 * S], [0, 0.034 * S]
    ], 8, [0.85, 1.0, 0.45]);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const cheek = makeMesh(`squirrel_cheek_${side}`, cheekGeo, matWoodLight);
        cheek.position.set(sgn * 0.028 * S, L.headY - 0.011 * S, L.sqZ + 0.042 * S);
        animGroup.add(cheek);

        const eye = makeMesh(`squirrel_eye_${side}`, eyeGeo, matEye);
        eye.position.set(sgn * 0.026 * S, L.headY + 0.006 * S, L.sqZ + 0.051 * S);
        animGroup.add(eye);

        const brow = makeMesh(`squirrel_brow_${side}`, browGeo, matWoodDark);
        brow.position.set(sgn * 0.025 * S, L.headY + 0.019 * S, L.sqZ + 0.049 * S);
        brow.rotation.set(0.18, sgn * 0.34, sgn * -0.16);
        animGroup.add(brow);

        const ear = markNamedPart(makeMesh(`squirrel_ear_${side}`, earGeo, matWoodMain));
        ear.position.set(sgn * 0.029 * S, L.headY + 0.032 * S, L.sqZ + 0.002 * S);
        ear.rotation.set(-0.10, sgn * 0.16, sgn * -0.24);
        animGroup.add(ear);

        const tuft = makeMesh(`squirrel_ear_inner_${side}`, earTuftGeo, matWoodDark);
        tuft.position.set(sgn * 0.031 * S, L.headY + 0.036 * S, L.sqZ + 0.007 * S);
        tuft.rotation.set(-0.10, sgn * 0.16, sgn * -0.24);
        animGroup.add(tuft);
    }
    cheekGeo.dispose();
    eyeGeo.dispose();
    browGeo.dispose();
    earGeo.dispose();
    earTuftGeo.dispose();

    const noseGeo = new THREE.SphereGeometry(L.rNose, 8, 6);
    const noseMesh = makeMesh('squirrel_nose', noseGeo, matWoodDark);
    noseMesh.position.set(0, L.headY - 0.004 * S, L.sqZ + 0.079 * S);
    noseMesh.scale.set(1.15, 0.85, 0.90);
    animGroup.add(noseMesh);
    noseGeo.dispose();

    // Sculpted forelimbs clutching carved acorn
    const acornY = sqBaseY + L.bodyH * 0.58;
    const acornZ = L.sqZ + L.rTorso + 0.020 * S;
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const armPts = [
            [sgn * 0.044 * S, sqBaseY + L.bodyH * 0.78, L.sqZ + 0.008 * S],
            [sgn * 0.052 * S, sqBaseY + L.bodyH * 0.64, L.sqZ + 0.036 * S],
            [sgn * 0.024 * S, acornY + 0.002 * S, acornZ - 0.002 * S]
        ];
        const armGeo = bakeConvexEdgeHighlight(makeTaperedTube(armPts, [0.016 * S, 0.013 * S, 0.011 * S], 10, 8));
        animGroup.add(makeMesh(`squirrel_arm_${side}`, armGeo, matWoodMain));
        armGeo.dispose();
    }

    // Held carved acorn with brass collar
    const acornBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.028 * S],
        [L.rAcorn * 0.55, -0.022 * S],
        [L.rAcorn * 0.98, -0.004 * S],
        [L.rAcorn * 0.96, 0.012 * S],
        [0, 0.016 * S]
    ], 14));
    const acornBody = markNamedPart(makeMesh('carved_acorn_nut', acornBodyGeo, matWoodLight));
    acornBody.position.set(0, acornY, acornZ);
    acornBody.rotation.x = 0.22;
    animGroup.add(acornBody);
    acornBodyGeo.dispose();

    const acornCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.006 * S],
        [L.rAcorn * 1.14, 0.008 * S],
        [L.rAcorn * 1.06, 0.022 * S],
        [L.rAcorn * 0.58, 0.030 * S],
        [0, 0.032 * S]
    ], 14));
    const acornCap = makeMesh('carved_acorn_cap', acornCapGeo, matWoodDark);
    acornCap.position.set(0, acornY, acornZ);
    acornCap.rotation.x = 0.22;
    animGroup.add(acornCap);
    acornCapGeo.dispose();

    const acornCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rAcorn * 0.94, 0.004 * S],
        [L.rAcorn * 1.10, 0.005 * S],
        [L.rAcorn * 1.10, 0.011 * S],
        [L.rAcorn * 0.94, 0.011 * S]
    ], 14));
    const acornCollar = makeMesh('carved_acorn_brass_collar', acornCollarGeo, matBrass);
    acornCollar.position.set(0, acornY, acornZ);
    acornCollar.rotation.x = 0.22;
    animGroup.add(acornCollar);
    acornCollarGeo.dispose();

    const stemGeo = makeTaperedTube([
        [0, acornY + 0.026 * S, acornZ + 0.005 * S],
        [0.004 * S, acornY + 0.038 * S, acornZ + 0.009 * S],
        [0.009 * S, acornY + 0.044 * S, acornZ + 0.011 * S]
    ], [0.0045 * S, 0.0035 * S, 0.0025 * S], 6, 6);
    animGroup.add(makeMesh('carved_acorn_stem', stemGeo, matWoodDark));
    stemGeo.dispose();

    // ---- 3. Sweeping Bushy Carved Tail (Stays Strictly Clear of Card Frame) ----
    const tailPts = [
        [0, sqBaseY + 0.028 * S, L.sqZ - 0.036 * S],
        [0, sqBaseY + 0.056 * S, L.sqZ - 0.072 * S],
        [0, sqBaseY + 0.118 * S * H, L.sqZ - 0.088 * S],
        [0, sqBaseY + 0.186 * S * H, L.sqZ - 0.074 * S],
        [0, sqBaseY + 0.226 * S * H, L.sqZ - 0.044 * S],
        [0, sqBaseY + 0.214 * S * H, L.sqZ - 0.022 * S]
    ];
    const tailRadii = [0.022 * S, 0.034 * S, 0.040 * S, 0.042 * S, 0.032 * S, 0.016 * S];
    const tailGeo = bakeConvexEdgeHighlight(makeTaperedTube(tailPts, tailRadii, 18, 12, {
        profile: 'round',
        aspect: 0.86,
        normalHint: [1, 0, 0]
    }));
    const tailMesh = markNamedPart(makeMesh('squirrel_bushy_tail', tailGeo, matWoodMain));
    animGroup.add(tailMesh);
    tailGeo.dispose();

    const stripePts = [
        [0, sqBaseY + 0.068 * S, L.sqZ - 0.075 * S],
        [0, sqBaseY + 0.124 * S * H, L.sqZ - 0.092 * S],
        [0, sqBaseY + 0.188 * S * H, L.sqZ - 0.079 * S],
        [0, sqBaseY + 0.228 * S * H, L.sqZ - 0.049 * S]
    ];
    const stripeGeo = makeTaperedTube(stripePts, [0.014 * S, 0.020 * S, 0.020 * S, 0.013 * S], 12, 8, {
        profile: 'ribbon',
        aspect: 0.65,
        normalHint: [1, 0, 0]
    });
    animGroup.add(makeMesh('squirrel_tail_ridge_inlay', stripeGeo, matWoodLight));
    stripeGeo.dispose();

    // ---- 4. Optional Carved Playing-Card Backdrop Frame (Structure Knob) ----
    if (hasCardFrame) {
        const frameCenterY = L.plinthTopY - 0.010 * S + L.cardH * 0.5;
        const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            L.cardW, L.cardH, L.cardD, 0.022 * S, 0.009 * S, 0.004 * S, { face: '+z' }
        ));
        const frameMesh = markNamedPart(makeMesh('card_backdrop_frame', frameGeo, matWoodDark));
        frameMesh.position.set(0, frameCenterY, L.frameZ);
        animGroup.add(frameMesh);
        frameGeo.dispose();

        // Recessed front card face inlay board
        const frontW = L.cardW - 0.048 * S;
        const frontH = L.cardH - 0.048 * S;
        const frontGeo = makeRoundedBox(frontW, frontH, 0.006 * S, 0.002 * S, 1, 2.2);
        const frontBoard = makeMesh('card_front_inlay_board', frontGeo, matWoodLight);
        frontBoard.position.set(0, frameCenterY, L.frameZ + L.cardD * 0.5 - 0.009 * S);
        animGroup.add(frontBoard);
        frontGeo.dispose();

        mountSurfaceDecal('decal_card_front_face', frontBoard, matCardFrontDecal, [frontW * 0.96, frontH * 0.96], {
            face: '+z',
            surfaceOffset: 0.0045,
            parent: animGroup
        });

        // Proud rear woodblock card-back plaque for rich back_34 view
        const backW = L.cardW - 0.030 * S;
        const backH = L.cardH - 0.030 * S;
        const backGeo = bakeConvexEdgeHighlight(makeRoundedBox(backW, backH, 0.007 * S, 0.0025 * S, 1, 2.2));
        const backBoard = markNamedPart(makeMesh('card_back_woodcut_plaque', backGeo, matWoodMain));
        backBoard.position.set(0, frameCenterY, L.frameZ - L.cardD * 0.5 - 0.002 * S);
        animGroup.add(backBoard);
        backGeo.dispose();

        mountSurfaceDecal('decal_card_back_face', backBoard, matCardBackDecal, [backW * 0.94, backH * 0.94], {
            face: '-z',
            surfaceOffset: 0.0045,
            parent: animGroup
        });

        // 4 chunky brass corner clasps
        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.034 * S, L.cardD + 0.012 * S, 0.004 * S, 1, 2.4));
        const cx = L.cardW * 0.5 - 0.012 * S;
        const cyOff = L.cardH * 0.5 - 0.012 * S;
        for (const [idx, sx, sy] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
            const clasp = makeMesh(`card_brass_corner_${idx}`, claspGeo, matBrass);
            clasp.position.set(sx * cx, frameCenterY + sy * cyOff, L.frameZ);
            animGroup.add(clasp);
        }
        claspGeo.dispose();

        // Top brass crest finial + accent rune bead
        const crestTopY = frameCenterY + L.cardH * 0.5;
        const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, L.cardD + 0.008 * S, 0.005 * S, 2, 2.3));
        const crestMesh = makeMesh('card_top_brass_crest', crestGeo, matBrass);
        crestMesh.position.set(0, crestTopY + 0.006 * S, L.frameZ);
        animGroup.add(crestMesh);
        crestGeo.dispose();

        const crestGemRaw = new THREE.OctahedronGeometry(0.0085 * S, 0);
        const crestGemGeo = makeFaceted(crestGemRaw, true);
        const crestGem = makeMesh('card_crest_rune_gem', crestGemGeo, matRuneCore, false);
        crestGem.position.set(0, crestTopY + 0.007 * S, L.frameZ + L.cardD * 0.5 + 0.006 * S);
        crestGem.scale.set(1.0, 1.0, 0.65);
        animGroup.add(crestGem);
        crestGemGeo.dispose();

        // Twin angled side-buttress braces anchoring frame solidly to plinth deck
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const bx = sgn * (L.cardW * 0.44);
            makeStrutBetween(
                `card_frame_brace_${side}`,
                [bx, L.plinthTopY + 0.072 * S, L.frameZ + 0.006 * S],
                [bx, L.plinthTopY - 0.006 * S, L.frameZ + 0.056 * S],
                [0.011 * S, 0.013 * S],
                matWoodDark,
                { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }

    const totalH = hasCardFrame ? (L.plinthTopY + L.cardH) : (L.headY + L.rHead + 0.06 * S);
    addSocket('pickup_center', animGroup, [0, totalH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_card_squirrel_carving', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}