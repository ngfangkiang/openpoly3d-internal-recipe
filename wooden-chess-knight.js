// Asset: wooden_chess_knight | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Sculpted Staunton-inspired wooden chess knight on turned baize-padded plinth.
// Supports 3 wood finishes, height proportion, toggleable brass collar/bridle, and night inlay glow.

export const meta = {
    id: 'wooden_chess_knight',
    name: 'Wooden Chess Knight',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_piece'],
    sceneTags: ['chess', 'knight', 'boardgame', 'wooden', 'staunton', 'tabletop', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'walnut', options: ['walnut', 'boxwood', 'ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasCrownCollar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Staunton Knight', values: { woodFinish: 'walnut', accentColor: '', bodyHeight: 1.0, hasCrownCollar: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Boxwood Knight', values: { woodFinish: 'boxwood', accentColor: '', bodyHeight: 0.85, hasCrownCollar: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Tournament Ebony', values: { woodFinish: 'ebony', accentColor: '', bodyHeight: 1.18, hasCrownCollar: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Enchanted Night Knight', values: { woodFinish: 'ebony', accentColor: '#FF9E2C', bodyHeight: 1.05, hasCrownCollar: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Carved Minimalist Boxwood', values: { woodFinish: 'boxwood', accentColor: '#C93B4B', bodyHeight: 0.95, hasCrownCollar: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wooden_chess_king', 'wooden_chess_rook', 'wooden_chess_board_tray', 'wooden_polyhedral_dice_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeRoundedBox,
        makeBeveledExtrude, makeFaceted, makeCreatureHeadLoft, evalCreatureHeadPoint,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['walnut', 'boxwood', 'ebony'], 'walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 0.85, 1.2, 1.0);
    const hasCrownCollar = options.hasCrownCollar !== undefined ? Boolean(options.hasCrownCollar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ woodFinish, accentColor, bodyHeight, hasCrownCollar, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        walnut: { wood: '#8C5B32', woodDark: '#5A361C', felt: '#2B6E47', brass: '#D4A24C', eye: '#2A1E17', rune: '#FF9E2C' },
        boxwood: { wood: '#D9B47A', woodDark: '#A67E47', felt: '#2E6F40', brass: '#CFA049', eye: '#2D2118', rune: '#3BA9FF' },
        ebony: { wood: '#3A312D', woodDark: '#231D1B', felt: '#8C2D38', brass: '#E2B454', eye: '#D4A24C', rune: '#FF9E2C' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.walnut;
    const runeHex = resolveHex(accentColor, pal.rune);

    const H = bodyHeight;
    const L = strictLayout({
        S,
        H,
        feltH: 0.012 * S,
        rFelt: 0.120 * S,
        rBase: 0.132 * S,
        rStem: 0.072 * S,
        rCollar: 0.098 * S,
        pedestalTopY: 0.148 * S * H,
        collarTopY: 0.172 * S * H,
        neckH: 0.215 * S * H,
        headPivotY: (0.172 + 0.205) * S * H,
        headPivotZ: -0.014 * S,
        headLen: 0.185 * S,
        craniumW: 0.056 * S,
        craniumH: 0.062 * S,
        snoutW: 0.036 * S,
        snoutH: 0.042 * S,
        rEye: 0.011 * S,
        rStud: 0.0085 * S,
        rPlaque: 0.034 * S,
        totalH: (0.172 + 0.215) * S * H + 0.125 * S
    });

    const matWood = makeMat('mat_knight_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matWoodDark = makeMat('mat_knight_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matFelt = makeMat('mat_knight_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.90, metalness: 0.0,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_knight_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matEye = makeMat('mat_knight_eye', 'glass_clear', {
        color: pal.eye, roughness: 0.10, metalness: 0.18
    });
    const matRune = makeMat('mat_knight_rune', 'emissive_core', {
        color: runeHex, roughness: 0.16, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.18,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_knight_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = '#2B221C';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E2B454';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F5DCA0';
        ctx.font = `700 ${Math.round(w * 0.34)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('N', cx, cy + h * 0.03, w * 0.52);
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.walnut;
        const g = rHex(applied.accentColor, p.rune);
        if (matByName.mat_knight_wood) matByName.mat_knight_wood.color.set(p.wood);
        if (matByName.mat_knight_wood_dark) matByName.mat_knight_wood_dark.color.set(p.woodDark);
        if (matByName.mat_knight_felt) matByName.mat_knight_felt.color.set(p.felt);
        if (matByName.mat_knight_brass) matByName.mat_knight_brass.color.set(p.brass);
        if (matByName.mat_knight_eye) matByName.mat_knight_eye.color.set(p.eye);
        if (matByName.mat_knight_rune) {
            matByName.mat_knight_rune.color.set(g);
            setDayEmissive(matByName.mat_knight_rune, g, 0.18);
            setNightEmissive(matByName.mat_knight_rune, g, 1.45);
        }
    });

    // 1. Baize Felt Base Pad & Turned Staunton Wooden Plinth
    const feltGeo = makeLatheProfile([
        [0, 0], [L.rFelt, 0], [L.rFelt, L.feltH], [0, L.feltH]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('knight_felt_pad', feltGeo, matFelt)));
    feltGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.feltH - 0.003 * S],
        [L.rBase * 0.96, L.feltH - 0.003 * S],
        [L.rBase, L.feltH + 0.014 * S],
        [L.rBase * 0.96, L.feltH + 0.032 * S],
        [L.rBase * 0.80, L.feltH + 0.044 * S],
        [L.rBase * 0.85, L.feltH + 0.056 * S],
        [L.rStem * 1.14, L.pedestalTopY * 0.62],
        [L.rStem, L.pedestalTopY * 0.84],
        [L.rCollar * 0.96, L.pedestalTopY],
        [L.rCollar, L.pedestalTopY + 0.011 * S],
        [L.rCollar * 0.86, L.collarTopY],
        [0, L.collarTopY]
    ], 24));
    const plinthMesh = markNamedPart(makeMesh('knight_turned_plinth', plinthGeo, matWood));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    // 2. Sculpted Arching Equine Neck & Proud Chest Bust
    const y0 = L.collarTopY - 0.010 * S;
    const neckPts = [
        [0, y0, -0.004 * S],
        [0, y0 + L.neckH * 0.24, 0.018 * S],
        [0, y0 + L.neckH * 0.52, 0.012 * S],
        [0, y0 + L.neckH * 0.78, -0.016 * S],
        [0, L.headPivotY + 0.008 * S, L.headPivotZ]
    ];
    const neckStations = [
        { t: 0.00, profile: 'circle', scaleX: 0.068 * S, scaleY: 0.074 * S },
        { t: 0.25, profile: 'circle', scaleX: 0.064 * S, scaleY: 0.078 * S },
        { t: 0.55, profile: 'circle', scaleX: 0.054 * S, scaleY: 0.068 * S },
        { t: 0.82, profile: 'circle', scaleX: 0.046 * S, scaleY: 0.056 * S },
        { t: 1.00, profile: 'circle', scaleX: 0.042 * S, scaleY: 0.048 * S }
    ];
    const neckGeo = bakeConvexEdgeHighlight(makeLoftSurface(neckPts, neckStations, {
        tubularSeg: 18, radialSeg: 16, normalHint: [1, 0, 0], smoothCapNormals: true
    }));
    animGroup.add(markNamedPart(makeMesh('knight_arched_neck', neckGeo, matWood)));
    neckGeo.dispose();

    // 3. Sculpted Carved Mane Spine & Layered Staunton Mane Waves (Back 3/4 & Top-Down Detail)
    const maneSpinePts = [
        [0, y0 + 0.012 * S, -0.068 * S],
        [0, y0 + L.neckH * 0.30, -0.058 * S],
        [0, y0 + L.neckH * 0.62, -0.066 * S],
        [0, y0 + L.neckH * 0.90, -0.068 * S],
        [0, L.headPivotY + 0.046 * S, L.headPivotZ - 0.022 * S]
    ];
    const maneSpineGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        maneSpinePts,
        [0.016 * S, 0.020 * S, 0.022 * S, 0.020 * S, 0.013 * S],
        14, 8, { profile: 'd_trim', aspect: 1.55, normalHint: [0, 0, -1] }
    ));
    animGroup.add(markNamedPart(makeMesh('knight_mane_ridge', maneSpineGeo, matWoodDark)));
    maneSpineGeo.dispose();

    const waveShape = [
        [-0.014 * S, -0.018 * S],
        [0.026 * S, -0.008 * S],
        [0.020 * S, 0.014 * S],
        [-0.012 * S, 0.020 * S]
    ];
    const waveGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(waveShape, 0.026 * S, 0.005 * S, {
        axis: 'x', bevelSegments: 2, cornerRadius: 0.005 * S
    }));
    const maneWaveCoords = [
        [y0 + L.neckH * 0.16, -0.066 * S, -0.25],
        [y0 + L.neckH * 0.34, -0.062 * S, -0.10],
        [y0 + L.neckH * 0.52, -0.066 * S, 0.05],
        [y0 + L.neckH * 0.70, -0.070 * S, 0.22],
        [y0 + L.neckH * 0.88, -0.064 * S, 0.42],
        [L.headPivotY + 0.036 * S, L.headPivotZ - 0.030 * S, 0.68]
    ];
    for (let i = 0; i < maneWaveCoords.length; i++) {
        const [wy, wz, wRotX] = maneWaveCoords[i];
        const wave = makeMesh(`knight_mane_tuft_${i + 1}`, waveGeo, i % 2 === 0 ? matWoodDark : matWood);
        wave.position.set(0, wy, wz);
        wave.rotation.set(wRotX, Math.PI, 0);
        animGroup.add(wave);
    }
    waveGeo.dispose();

    // 4. Sculpted Staunton Horse Head, Ears, Eyes, Nostrils & Cheek Jowl
    const headGroup = makeGroup('knight_head_group');
    headGroup.position.set(0, L.headPivotY, L.headPivotZ);
    headGroup.rotation.set(0.46, 0, 0);
    animGroup.add(headGroup);

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.012 * S,
        browRidge: 0.007 * S,
        orbitIndent: 0.005 * S,
        cheekboneFlare: 0.010 * S
    };
    const headGeo = bakeConvexEdgeHighlight(makeCreatureHeadLoft({ ...headSpec, tubularSeg: 18, radialSeg: 16 }));
    headGroup.add(markNamedPart(makeMesh('knight_horse_head', headGeo, matWood)));
    headGeo.dispose();

    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.052 * S, 0.068 * S, 0.016 * S, 2, 2.4));
    const jawMesh = makeMesh('knight_cheek_jowl', jawGeo, matWood);
    jawMesh.position.set(0, -0.022 * S, 0.024 * S);
    headGroup.add(jawMesh);
    jawGeo.dispose();

    const earOuterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.016 * S, 0.004 * S], [0.018 * S, 0.024 * S], [0.010 * S, 0.054 * S], [0, 0.068 * S]
    ], 10, [0.72, 1.0, 1.05]));
    const earInnerGeo = makeLatheProfile([
        [0, 0.008 * S], [0.009 * S, 0.018 * S], [0.005 * S, 0.044 * S], [0, 0.052 * S]
    ], 8, [0.55, 1.0, 0.72]);
    const eyeSocketGeo = new THREE.SphereGeometry(L.rEye * 1.32, 10, 8);
    const eyeGeo = new THREE.SphereGeometry(L.rEye, 10, 8);
    const nostrilGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        const earPt = evalCreatureHeadPoint(headSpec, 0.16, sgn * 34, -0.008 * S);
        const ear = markNamedPart(makeMesh(`knight_ear_${side}`, earOuterGeo, matWood));
        ear.position.set(earPt[0], earPt[1], earPt[2]);
        ear.rotation.set(0.18, sgn * 0.22, -sgn * 0.20);
        headGroup.add(ear);

        const earIn = makeMesh(`knight_ear_inner_${side}`, earInnerGeo, matWoodDark);
        earIn.position.set(earPt[0] + sgn * 0.002 * S, earPt[1] + 0.004 * S, earPt[2] + 0.006 * S);
        earIn.rotation.set(0.18, sgn * 0.22, -sgn * 0.20);
        headGroup.add(earIn);

        const eyePt = evalCreatureHeadPoint(headSpec, 0.42, sgn * 72, -0.002 * S);
        const socket = makeMesh(`knight_eye_socket_${side}`, eyeSocketGeo, matWoodDark);
        socket.position.set(eyePt[0] - sgn * 0.003 * S, eyePt[1], eyePt[2]);
        socket.scale.set(0.75, 0.92, 1.10);
        headGroup.add(socket);

        const eye = markNamedPart(makeMesh(`knight_eye_${side}`, eyeGeo, matEye));
        eye.position.set(eyePt[0] + sgn * 0.002 * S, eyePt[1], eyePt[2] + 0.002 * S);
        eye.scale.set(0.78, 0.95, 1.0);
        headGroup.add(eye);

        const nosPt = evalCreatureHeadPoint(headSpec, 0.86, sgn * 48, -0.001 * S);
        const nos = makeMesh(`knight_nostril_${side}`, nostrilGeo, matWoodDark);
        nos.position.set(nosPt[0], nosPt[1], nosPt[2]);
        nos.scale.set(0.75, 0.85, 1.25);
        headGroup.add(nos);
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();
    eyeSocketGeo.dispose();
    eyeGeo.dispose();
    nostrilGeo.dispose();

    // 5. Front Pedestal Emblem Boss + Circular Staunton Decal + Core Pivot Inlay
    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPlaque * 2.0, L.rPlaque * 2.0, 0.020 * S, 0.006 * S, 2, 2.4));
    const bossMesh = markNamedPart(makeMesh('knight_front_crest_boss', bossGeo, hasCrownCollar ? matBrass : matWoodDark));
    bossMesh.position.set(0, L.pedestalTopY * 0.56, L.rStem * 1.06);
    animGroup.add(bossMesh);
    bossGeo.dispose();

    const decalSize = L.rPlaque * 1.72;
    mountSurfaceDecal('knight_crest_decal', bossMesh, matCrestDecal, [decalSize, decalSize], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.collarTopY + 0.018 * S, 0.072 * S], {
        role: 'energy_core', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-180, 180] }
    });
    const gemRaw = new THREE.OctahedronGeometry(0.015 * S, 0);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRaw));
    const gemMesh = markNamedPart(makeMesh('knight_chest_rune_gem', gemGeo, matRune));
    gemMesh.scale.set(1.0, 1.25, 0.65);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // 6. Structural Toggle: Gilded Brass Collar, Bridle Harness, Bit Rings & Plinth Studs
    if (hasCrownCollar) {
        const brassCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCollar * 0.84, L.pedestalTopY - 0.004 * S],
            [L.rCollar * 1.05, L.pedestalTopY + 0.004 * S],
            [L.rCollar * 1.05, L.collarTopY - 0.004 * S],
            [L.rCollar * 0.84, L.collarTopY + 0.002 * S]
        ], 24));
        animGroup.add(markNamedPart(makeMesh('knight_brass_collar', brassCollarGeo, matBrass)));
        brassCollarGeo.dispose();

        const footBrassGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBase * 0.94, L.feltH + 0.006 * S],
            [L.rBase * 1.03, L.feltH + 0.010 * S],
            [L.rBase * 1.03, L.feltH + 0.024 * S],
            [L.rBase * 0.94, L.feltH + 0.028 * S]
        ], 24));
        animGroup.add(makeMesh('knight_base_brass_band', footBrassGeo, matBrass));
        footBrassGeo.dispose();

        const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
            const stud = makeMesh(`knight_base_stud_${i + 1}`, studGeo, matBrass);
            stud.position.set(Math.cos(ang) * L.rBase * 0.94, L.feltH + 0.044 * S, Math.sin(ang) * L.rBase * 0.94);
            animGroup.add(stud);
        }
        studGeo.dispose();

        // Bridle noseband & cheek straps conformed to headSpec
        const noseBandPts = [];
        for (let k = 0; k <= 12; k++) {
            const deg = -180 + (k / 12) * 360;
            noseBandPts.push(evalCreatureHeadPoint(headSpec, 0.72, deg, 0.004 * S));
        }
        const noseBandGeo = makeTaperedTube(noseBandPts, 0.0055 * S, 16, 6, { profile: 'strap', closed: true });
        headGroup.add(markNamedPart(makeMesh('knight_bridle_noseband', noseBandGeo, matBrass)));
        noseBandGeo.dispose();

        const bitRingGeo = new THREE.TorusGeometry(0.013 * S, 0.0038 * S, 6, 12);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cheekPts = [
                evalCreatureHeadPoint(headSpec, 0.72, sgn * 84, 0.004 * S),
                evalCreatureHeadPoint(headSpec, 0.50, sgn * 86, 0.004 * S),
                evalCreatureHeadPoint(headSpec, 0.24, sgn * 56, 0.005 * S)
            ];
            const cheekGeo = makeTaperedTube(cheekPts, 0.005 * S, 10, 6, { profile: 'strap' });
            headGroup.add(makeMesh(`knight_bridle_cheek_${side}`, cheekGeo, matBrass));
            cheekGeo.dispose();

            const bitPt = evalCreatureHeadPoint(headSpec, 0.72, sgn * 88, 0.007 * S);
            const bitRing = makeMesh(`knight_bit_ring_${side}`, bitRingGeo, matBrass);
            bitRing.position.set(bitPt[0], bitPt[1], bitPt[2]);
            bitRing.rotation.set(0, Math.PI * 0.5, 0);
            headGroup.add(bitRing);
        }
        bitRingGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.44, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_knight_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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