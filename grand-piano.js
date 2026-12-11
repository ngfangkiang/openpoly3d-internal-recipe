// Asset: grand_piano | Pack: music_stage | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'grand_piano',
    name: 'Concert Grand Piano',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'openable_lid', 'seating_bench', 'surface_placement'],
    sceneTags: ['piano', 'grand_piano', 'music', 'stage', 'concert', 'instrument', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ebony_gold', options: ['ebony_gold', 'ivory_pearl', 'mahogany_rosewood'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.85, min: 1.55, max: 2.15, step: 0.15 },
        hasBench: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.75, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Concert Ebony Grand', values: { colorway: 'ebony_gold', accentColor: '', bodyLength: 1.85, hasBench: true, openAmount: 0.75, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Closed Baby Grand', values: { colorway: 'ivory_pearl', accentColor: '', bodyLength: 1.55, hasBench: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Full Concert Hall', values: { colorway: 'ebony_gold', accentColor: '', bodyLength: 2.15, hasBench: true, openAmount: 1.0, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Recital', values: { colorway: 'mahogany_rosewood', accentColor: '#FF9E2C', bodyLength: 1.85, hasBench: true, openAmount: 0.75, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Solo Pearl Parlor', values: { colorway: 'ivory_pearl', accentColor: '#00E5FF', bodyLength: 1.70, hasBench: false, openAmount: 0.50, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['concert_stage_mic_stand', 'acoustic_cello_stand', 'orchestra_music_stand', 'stage_spotlight_truss'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ebony_gold', 'ivory_pearl', 'mahogany_rosewood'], 'ebony_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.55, 2.15, 1.85);
    const hasBench = options.hasBench !== undefined ? Boolean(options.hasBench) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasBench, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ebony_gold: { lacquer: '#1B1D22', lacquerInner: '#24272F', spruce: '#D9B178', brass: '#D9A74A', felt: '#9E2430', leather: '#232024', glow: '#FFAE42' },
        ivory_pearl: { lacquer: '#F3EFE6', lacquerInner: '#E5DFD3', spruce: '#E0BF88', brass: '#D4A54D', felt: '#A93242', leather: '#C9B9A3', glow: '#FFE394' },
        mahogany_rosewood: { lacquer: '#4D1F1A', lacquerInner: '#3B1612', spruce: '#CFA063', brass: '#DCA94E', felt: '#1D5E4A', leather: '#3D231A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.ebony_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bodyW = 1.48 * S;
    const halfW = bodyW * 0.5;
    const rimLen = (bodyLength - 0.30) * S;
    const zRimFront = 0.44 * S;
    const zTail = zRimFront - rimLen;
    const rimBotY = 0.67 * S;
    const rimH = 0.30 * S;
    const rimTopY = rimBotY + rimH;
    const keybedY = 0.73 * S;
    const keybedD = 0.34 * S;
    const keybedFrontZ = zRimFront + keybedD;
    const benchW = 0.78 * S;
    const benchD = 0.38 * S;
    const benchSeatY = 0.48 * S;
    const benchZ = keybedFrontZ + 0.42 * S;

    const L = strictLayout({
        S, bodyW, halfW, rimLen, zRimFront, zTail, rimBotY, rimH, rimTopY,
        wallT: 0.055 * S, lidThick: 0.028 * S, soundboardY: rimBotY + 0.065 * S,
        keybedY, keybedD, keybedFrontZ, keybedZ: zRimFront + keybedD * 0.5,
        lyreZ: zRimFront - 0.04 * S, lyreBoxY: 0.095 * S,
        benchW, benchD, benchSeatY, benchZ,
        rLegTop: 0.046 * S, rLegBot: 0.026 * S, rCaster: 0.024 * S
    });

    const matLacquer = makeMat('mat_piano_lacquer', 'primary_surface', {
        color: pal.lacquer, roughness: 0.16, metalness: 0.06,
        clearcoat: 0.85, clearcoatRoughness: 0.08, hdrClearcoat: 0.95, hdrClearcoatRoughness: 0.05
    });
    const matLacquerTrim = makeMat('mat_piano_trim', 'secondary_trim', {
        color: pal.lacquerInner, roughness: 0.30, metalness: 0.06
    });
    const matSpruce = makeMat('mat_piano_spruce', 'wood_natural', {
        color: pal.spruce, roughness: 0.72, metalness: 0.02
    });
    const matBrass = makeMat('mat_piano_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matSteel = makeMat('mat_piano_steel', 'metal_hardware', {
        color: '#C2CCD6', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCopper = makeMat('mat_piano_copper', 'metal_hardware', {
        color: '#B86E43', roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86
    });
    const matIvory = makeMat('mat_piano_ivory', 'secondary_trim', {
        color: '#FAF6EC', roughness: 0.20, metalness: 0.02
    });
    const matEbony = makeMat('mat_piano_ebony', 'secondary_trim', {
        color: '#191B20', roughness: 0.44, metalness: 0.04
    });
    const matFelt = makeMat('mat_piano_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_piano_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matPaper = makeMat('mat_piano_paper', 'cloth_accent', {
        color: '#F5EEDB', roughness: 0.84, metalness: 0.0
    });
    const matLampGlow = makeMat('mat_piano_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matLogoDecal = makeCanvasDecal('mat_piano_logo', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E6BC63';
        ctx.lineWidth = 4;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#F0C973';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AURELIA', w * 0.5, h * 0.44, w - 56);
        ctx.font = '600 18px sans-serif';
        ctx.fillText('CONCERT GRAND', w * 0.5, h * 0.74, w - 64);
    }, { width: 512, height: 128, roughness: 0.24, metalness: 0.48, transparent: true });

    const matKeybedDecal = makeCanvasDecal('mat_piano_keys_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FAF6EC';
        ctx.fillRect(0, 0, w, h);
        const count = 42;
        const step = w / count;
        ctx.strokeStyle = '#C8C0B0';
        ctx.lineWidth = 2;
        for (let i = 1; i < count; i++) {
            const x = i * step;
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
            ctx.stroke();
        }
        ctx.fillStyle = '#EAE2D2';
        ctx.fillRect(0, h - 10, w, 10);
    }, { width: 512, height: 128, roughness: 0.22, metalness: 0.02, transparent: false });

    const matScoreDecal = makeCanvasDecal('mat_piano_score', (ctx, w, h) => {
        ctx.fillStyle = '#F7F0DE';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2B2520';
        ctx.font = 'bold 26px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('NOCTURNE IN E-FLAT', w * 0.5, 42, w - 48);
        ctx.strokeStyle = '#3B342D';
        ctx.lineWidth = 2;
        for (let sys = 0; sys < 5; sys++) {
            const y0 = 78 + sys * 82;
            for (let l = 0; l < 5; l++) {
                ctx.beginPath();
                ctx.moveTo(34, y0 + l * 10);
                ctx.lineTo(w - 34, y0 + l * 10);
                ctx.stroke();
            }
            for (let n = 0; n < 10; n++) {
                const nx = 62 + n * 41;
                const ny = y0 + ((n * 7 + sys * 3) % 5) * 9;
                ctx.beginPath();
                ctx.ellipse(nx, ny, 6, 4.5, -0.35, 0, Math.PI * 2);
                ctx.fill();
                ctx.beginPath();
                ctx.moveTo(nx + 5, ny);
                ctx.lineTo(nx + 5, ny - 26);
                ctx.stroke();
            }
        }
    }, { width: 512, height: 512, roughness: 0.85, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ebony_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_piano_lacquer) matByName.mat_piano_lacquer.color.set(p.lacquer);
        if (matByName.mat_piano_trim) matByName.mat_piano_trim.color.set(p.lacquerInner);
        if (matByName.mat_piano_spruce) matByName.mat_piano_spruce.color.set(p.spruce);
        if (matByName.mat_piano_brass) matByName.mat_piano_brass.color.set(p.brass);
        if (matByName.mat_piano_felt) matByName.mat_piano_felt.color.set(p.felt);
        if (matByName.mat_piano_leather) matByName.mat_piano_leather.color.set(p.leather);
        if (matByName.mat_piano_lamp_glow) {
            matByName.mat_piano_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_piano_lamp_glow, g, 0.20);
            setNightEmissive(matByName.mat_piano_lamp_glow, g, 1.65);
        }
    });

    const makePianoContour = (inset = 0) => {
        const vFront = -L.zRimFront + inset;
        const vTail = -L.zTail - inset;
        const uLeft = -L.halfW + inset;
        const uRight = L.halfW - inset;
        const uTailRight = 0.16 * L.halfW - inset;
        const tailR = (uTailRight - uLeft) * 0.5;
        const uTailC = (uLeft + uTailRight) * 0.5;
        const vTailC = vTail - tailR;
        const spanV = vTail - vFront;

        const pts = [];
        pts.push([uLeft, vFront]);
        pts.push([uRight, vFront]);
        const vCheekEnd = vFront + spanV * 0.20;
        pts.push([uRight, vCheekEnd]);

        const p0 = [uRight, vCheekEnd];
        const p1 = [uRight, vFront + spanV * 0.42];
        const p2 = [uTailRight - 0.08 * S, vFront + spanV * 0.56];
        const p3 = [uTailRight, vTailC];
        const bezSteps = 10;
        for (let i = 1; i <= bezSteps; i++) {
            const t = i / bezSteps;
            const mt = 1 - t;
            const u = mt * mt * mt * p0[0] + 3 * mt * mt * t * p1[0] + 3 * mt * t * t * p2[0] + t * t * t * p3[0];
            const v = mt * mt * mt * p0[1] + 3 * mt * mt * t * p1[1] + 3 * mt * t * t * p2[1] + t * t * t * p3[1];
            pts.push([u, v]);
        }

        const arcSteps = 10;
        for (let i = 1; i <= arcSteps; i++) {
            const a = (i / arcSteps) * Math.PI;
            pts.push([uTailC + Math.cos(a) * tailR, vTailC + Math.sin(a) * tailR]);
        }
        return pts;
    };

    const makeCircleHole = (cx, cy, r, segs = 12) => {
        const pts = [];
        for (let i = segs - 1; i >= 0; i--) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
        }
        return pts;
    };

    const outerPts = makePianoContour(0);
    const innerPts = makePianoContour(L.wallT);
    const innerHoleCW = [...innerPts].reverse();

    const rimGeo = makeBeveledExtrude(outerPts, L.rimH, 0.008 * S, { axis: 'z', bevelSegments: 2, holes: [innerHoleCW] });
    const rimMesh = markNamedPart(makeMesh('piano_rim', rimGeo, matLacquer));
    rimMesh.rotation.x = -Math.PI * 0.5;
    rimMesh.position.set(0, L.rimBotY + L.rimH * 0.5, 0);
    animGroup.add(rimMesh);

    const rimBottomGeo = makeBeveledExtrude(makePianoContour(0.012 * S), 0.036 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 });
    const rimBottom = makeMesh('piano_belly_plate', rimBottomGeo, matLacquerTrim);
    rimBottom.rotation.x = -Math.PI * 0.5;
    rimBottom.position.set(0, L.rimBotY + 0.018 * S, 0);
    animGroup.add(rimBottom);

    const trimLipGeo = makeBeveledExtrude(makePianoContour(-0.006 * S), 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 1, holes: [innerHoleCW] });
    const trimLip = makeMesh('piano_rim_brass_trim', trimLipGeo, matBrass);
    trimLip.rotation.x = -Math.PI * 0.5;
    trimLip.position.set(0, L.rimBotY + 0.022 * S, 0);
    animGroup.add(trimLip);

    const sbPts = makePianoContour(L.wallT + 0.004 * S);
    const sbGeo = makeBeveledExtrude(sbPts, 0.026 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 });
    const sbMesh = markNamedPart(makeMesh('piano_soundboard', sbGeo, matSpruce));
    sbMesh.rotation.x = -Math.PI * 0.5;
    sbMesh.position.set(0, L.soundboardY, 0);
    animGroup.add(sbMesh);

    const harpPts = makePianoContour(L.wallT + 0.035 * S);
    const holeZ1 = -0.35 * S;
    const holeZ2 = -0.68 * S;
    const holeZ3 = -0.10 * S;
    const harpHoles = [
        makeCircleHole(-0.34 * S, -holeZ1, 0.09 * S, 12),
        makeCircleHole(-0.28 * S, -holeZ2, 0.08 * S, 12),
        makeCircleHole(0.18 * S, -holeZ3, 0.075 * S, 12)
    ];
    const harpGeo = makeBeveledExtrude(harpPts, 0.024 * S, 0.006 * S, { axis: 'z', bevelSegments: 1, holes: harpHoles });
    const harpMesh = markNamedPart(makeMesh('piano_harp_plate', harpGeo, matBrass));
    harpMesh.rotation.x = -Math.PI * 0.5;
    harpMesh.position.set(0, L.soundboardY + 0.036 * S, 0);
    animGroup.add(harpMesh);

    const harpY = L.soundboardY + 0.056 * S;
    makeStrutBetween('piano_harp_brace_1', [-0.48 * S, harpY, L.zRimFront - 0.14 * S], [-0.46 * S, harpY, L.zTail + 0.24 * S], 0.015 * S, matBrass, { parent: animGroup });
    makeStrutBetween('piano_harp_brace_2', [-0.08 * S, harpY, L.zRimFront - 0.14 * S], [-0.26 * S, harpY, L.zTail + 0.22 * S], 0.014 * S, matBrass, { parent: animGroup });
    makeStrutBetween('piano_harp_brace_3', [0.34 * S, harpY, L.zRimFront - 0.14 * S], [0.02 * S, harpY, L.zTail + 0.36 * S], 0.013 * S, matBrass, { parent: animGroup });

    const trebleBridge = makeMesh('piano_treble_bridge', makeRoundedBox(0.72 * S, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.5), matSpruce);
    trebleBridge.position.set(0.08 * S, harpY + 0.004 * S, -0.22 * S);
    trebleBridge.rotation.y = 0.42;
    animGroup.add(trebleBridge);

    const stringY = harpY + 0.018 * S;
    const trebleCount = 14;
    for (let i = 0; i < trebleCount; i++) {
        const t = i / (trebleCount - 1);
        const xFront = (-0.18 + t * 0.72) * S;
        const zFront = L.zRimFront - 0.16 * S;
        const xRear = (-0.42 + t * 0.58) * S;
        const zRear = L.zTail + (0.28 + t * 0.48) * S;
        makeStrutBetween(`piano_string_treble_${i + 1}`, [xFront, stringY, zFront], [xRear, stringY, zRear], 0.0032 * S, matSteel, { parent: animGroup, radialSeg: 5 });
    }
    const bassCount = 8;
    for (let i = 0; i < bassCount; i++) {
        const t = i / (bassCount - 1);
        const xFront = (-0.60 + t * 0.32) * S;
        const zFront = L.zRimFront - 0.16 * S;
        const xRear = (-0.28 + t * 0.34) * S;
        const zRear = L.zTail + (0.20 + t * 0.16) * S;
        makeStrutBetween(`piano_string_bass_${i + 1}`, [xFront, stringY + 0.012 * S, zFront], [xRear, stringY + 0.012 * S, zRear], 0.0045 * S, matCopper, { parent: animGroup, radialSeg: 5 });
    }

    const damperRail = makeMesh('piano_damper_rail', makeRoundedBox(L.bodyW - 0.24 * S, 0.036 * S, 0.055 * S, 0.008 * S, 1, 2.5), matFelt);
    damperRail.position.set(0, harpY + 0.036 * S, L.zRimFront - 0.20 * S);
    const pinBlock = makeMesh('piano_pinblock', makeRoundedBox(L.bodyW - 0.18 * S, 0.032 * S, 0.11 * S, 0.008 * S, 1, 2.5), matBrass);
    pinBlock.position.set(0, harpY + 0.008 * S, L.zRimFront - 0.10 * S);
    animGroup.add(damperRail, pinBlock);

    const keybedMesh = markNamedPart(makeMesh('piano_keybed', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.02 * S, 0.072 * S, L.keybedD + 0.08 * S, 0.014 * S, 2, 2.5)), matLacquer));
    keybedMesh.position.set(0, L.keybedY - 0.036 * S, L.keybedZ - 0.02 * S);
    animGroup.add(keybedMesh);

    const keyslip = makeMesh('piano_keyslip', makeRoundedBox(L.bodyW - 0.10 * S, 0.034 * S, 0.024 * S, 0.006 * S, 1, 2.5), matLacquer);
    keyslip.position.set(0, L.keybedY + 0.010 * S, L.keybedFrontZ - 0.012 * S);
    animGroup.add(keyslip);

    const cheekW = 0.068 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const cheek = makeMesh(`piano_cheek_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(cheekW, 0.145 * S, L.keybedD + 0.02 * S, 0.014 * S, 2, 2.5)), matLacquer);
        cheek.position.set(sgn * (L.halfW - cheekW * 0.5 + 0.006 * S), L.keybedY + 0.048 * S, L.keybedZ);
        const cheekBrass = makeMesh(`piano_cheek_trim_${tag}`, makeRoundedBox(0.012 * S, 0.08 * S, 0.014 * S, 0.003 * S, 1, 2.5), matBrass);
        cheekBrass.position.set(sgn * (L.halfW - cheekW * 0.5 + 0.006 * S), L.keybedY + 0.055 * S, L.keybedFrontZ + 0.010 * S);
        animGroup.add(cheek, cheekBrass);
    }

    const keysSpanW = L.bodyW - cheekW * 2 - 0.02 * S;
    const whiteDeck = markNamedPart(makeMesh('piano_white_keys', makeRoundedBox(keysSpanW, 0.026 * S, 0.185 * S, 0.005 * S, 1, 2.6), matIvory));
    whiteDeck.position.set(0, L.keybedY + 0.014 * S, L.keybedFrontZ - 0.125 * S);
    animGroup.add(whiteDeck);
    mountSurfaceDecal('piano_white_keys_seams', whiteDeck, matKeybedDecal, [keysSpanW * 0.98, 0.175 * S], { face: '+y', surfaceOffset: 0.0035 * S });

    const keyFeltStrip = makeMesh('piano_key_felt_strip', makeRoundedBox(keysSpanW, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.5), matFelt);
    keyFeltStrip.position.set(0, L.keybedY + 0.030 * S, L.keybedFrontZ - 0.218 * S);
    animGroup.add(keyFeltStrip);

    const blackKeyGeo = makeRoundedBox(0.015 * S, 0.018 * S, 0.105 * S, 0.003 * S, 1, 2.5);
    const octaves = 5;
    const whitePerOct = 7;
    const totalWhites = octaves * whitePerOct;
    const whitePitch = keysSpanW / totalWhites;
    const blackOffsets = [0.65, 1.65, 3.65, 4.65, 5.65];
    let bkIdx = 0;
    for (let oct = 0; oct < octaves; oct++) {
        for (const off of blackOffsets) {
            bkIdx++;
            const bx = -keysSpanW * 0.5 + (oct * whitePerOct + off) * whitePitch;
            const bk = makeMesh(`piano_black_key_${bkIdx}`, blackKeyGeo, matEbony);
            bk.position.set(bx, L.keybedY + 0.032 * S, L.keybedFrontZ - 0.162 * S);
            animGroup.add(bk);
        }
    }
    blackKeyGeo.dispose();

    const fallboardOpen = clamp(openAmount * 1.6, 0.0, 1.0, 1.0);
    const fallboardPivot = markNamedPart(mountPivotAtLocal('fallboard_pivot', animGroup, [0, L.keybedY + 0.105 * S, L.zRimFront + 0.05 * S], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-90, 0] }, defaultOpenRatio: fallboardOpen
    }));
    const fallboardOff = makeOffsetGroup(fallboardPivot, 'fallboard_open_offset', { rot: [-fallboardOpen * (86 * Math.PI / 180), 0, 0] });
    const fallboardMesh = markNamedPart(makeMesh('piano_fallboard', bakeConvexEdgeHighlight(makeRoundedBox(keysSpanW + 0.01 * S, 0.024 * S, 0.24 * S, 0.008 * S, 2, 2.5)), matLacquer));
    fallboardMesh.position.set(0, 0, 0.12 * S);
    fallboardOff.add(fallboardMesh);
    mountSurfaceDecal('piano_fallboard_logo', fallboardMesh, matLogoDecal, [0.34 * S, 0.085 * S], { face: '+y', surfaceOffset: 0.004 * S });

    const musicDesk = markNamedPart(makeMesh('piano_music_desk', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.24 * S, 0.018 * S, 0.006 * S, 2, 2.5)), matLacquer));
    musicDesk.position.set(0, L.rimTopY + 0.10 * S, L.zRimFront - 0.03 * S);
    musicDesk.rotation.x = -0.26;
    const deskLedge = makeMesh('piano_music_ledge', makeRoundedBox(0.80 * S, 0.018 * S, 0.055 * S, 0.005 * S, 1, 2.5), matLacquer);
    deskLedge.position.set(0, L.rimTopY - 0.006 * S, L.zRimFront + 0.015 * S);
    const deskTrimL = makeMesh('piano_music_filigree_l', makeRoundedBox(0.24 * S, 0.14 * S, 0.010 * S, 0.004 * S, 1, 2.5), matBrass);
    deskTrimL.position.set(-0.22 * S, L.rimTopY + 0.10 * S, L.zRimFront - 0.020 * S);
    deskTrimL.rotation.x = -0.26;
    const deskTrimR = makeMesh('piano_music_filigree_r', makeRoundedBox(0.24 * S, 0.14 * S, 0.010 * S, 0.004 * S, 1, 2.5), matBrass);
    deskTrimR.position.set(0.22 * S, L.rimTopY + 0.10 * S, L.zRimFront - 0.020 * S);
    deskTrimR.rotation.x = -0.26;
    animGroup.add(musicDesk, deskLedge, deskTrimL, deskTrimR);

    const scoreL = makeMesh('piano_sheet_music_l', makeRoundedBox(0.21 * S, 0.27 * S, 0.006 * S, 0.002 * S, 1, 2.6), matPaper);
    scoreL.position.set(-0.11 * S, L.rimTopY + 0.125 * S, L.zRimFront - 0.008 * S);
    scoreL.rotation.set(-0.26, 0.08, 0);
    const scoreR = makeMesh('piano_sheet_music_r', makeRoundedBox(0.21 * S, 0.27 * S, 0.006 * S, 0.002 * S, 1, 2.6), matPaper);
    scoreR.position.set(0.11 * S, L.rimTopY + 0.125 * S, L.zRimFront - 0.008 * S);
    scoreR.rotation.set(-0.26, -0.08, 0);
    animGroup.add(scoreL, scoreR);
    mountSurfaceDecal('piano_score_decal_l', scoreL, matScoreDecal, [0.19 * S, 0.25 * S], { face: '+z', surfaceOffset: 0.0035 * S });
    mountSurfaceDecal('piano_score_decal_r', scoreR, matScoreDecal, [0.19 * S, 0.25 * S], { face: '+z', surfaceOffset: 0.0035 * S });

    const lampBase = makeMesh('piano_lamp_base', makeRoundedBox(0.16 * S, 0.022 * S, 0.045 * S, 0.006 * S, 1, 2.5), matBrass);
    lampBase.position.set(0, L.rimTopY + 0.22 * S, L.zRimFront - 0.058 * S);
    const lampShadeGeo = makeLatheProfile([[0, 0], [0.024 * S, 0.004 * S], [0.024 * S, 0.34 * S], [0, 0.34 * S]], 10);
    const lampShade = makeMesh('piano_lamp_shade', lampShadeGeo, matBrass);
    lampShade.rotation.z = Math.PI * 0.5;
    lampShade.position.set(0.17 * S, L.rimTopY + 0.29 * S, L.zRimFront + 0.03 * S);
    const lampBulb = makeMesh('piano_lamp_bulb', makeRoundedBox(0.28 * S, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.5), matLampGlow, false);
    lampBulb.position.set(0, L.rimTopY + 0.274 * S, L.zRimFront + 0.03 * S);
    animGroup.add(lampBase, lampShade, lampBulb);
    makeStrutBetween('piano_lamp_arm_l', [-0.06 * S, L.rimTopY + 0.22 * S, L.zRimFront - 0.055 * S], [-0.06 * S, L.rimTopY + 0.29 * S, L.zRimFront + 0.025 * S], 0.006 * S, matBrass, { parent: animGroup });
    makeStrutBetween('piano_lamp_arm_r', [0.06 * S, L.rimTopY + 0.22 * S, L.zRimFront - 0.055 * S], [0.06 * S, L.rimTopY + 0.29 * S, L.zRimFront + 0.025 * S], 0.006 * S, matBrass, { parent: animGroup });
    lampShadeGeo.dispose();

    const lidHingeX = -L.halfW + 0.024 * S;
    const lidHingeY = L.rimTopY + 0.006 * S;
    const lidHingeZ = -0.18 * S;
    const lidOpenRad = openAmount * (38 * Math.PI / 180);
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [lidHingeX, lidHingeY, lidHingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [0, 40] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [0, 0, lidOpenRad] });

    const lidPts = makePianoContour(-0.006 * S);
    const lidGeo = makeBeveledExtrude(lidPts, L.lidThick, 0.007 * S, { axis: 'z', bevelSegments: 2 });
    const lidMesh = markNamedPart(makeMesh('piano_lid_main', lidGeo, matLacquer));
    lidMesh.rotation.x = -Math.PI * 0.5;
    lidMesh.position.set(-lidHingeX, L.lidThick * 0.5 + 0.004 * S, -lidHingeZ);
    lidOff.add(lidMesh);

    for (let i = 0; i < 3; i++) {
        const hz = L.zRimFront - (0.22 + i * (L.rimLen * 0.30));
        const hinge = makeMesh(`piano_lid_hinge_${i + 1}`, makeRoundedBox(0.026 * S, 0.016 * S, 0.085 * S, 0.004 * S, 1, 2.5), matBrass);
        hinge.position.set(-L.halfW - 0.002 * S, L.rimTopY + 0.004 * S, hz);
        animGroup.add(hinge);
    }

    const propX = L.halfW - 0.095 * S;
    const propY = L.rimTopY - 0.025 * S;
    const propZ = L.zRimFront - 0.14 * S;
    const propPivot = markNamedPart(mountPivotAtLocal('prop_stick_pivot', animGroup, [propX, propY, propZ], {
        role: 'lid_prop', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-70, 15] }, defaultOpenRatio: openAmount
    }));
    if (openAmount > 0.12) {
        const dSpan = (L.halfW - 0.13 * S) - lidHingeX;
        const tipX = lidHingeX + dSpan * Math.cos(lidOpenRad);
        const tipY = lidHingeY + dSpan * Math.sin(lidOpenRad);
        const dx = tipX - propX;
        const dy = tipY - propY;
        const stickLen = Math.hypot(dx, dy);
        const stickAngleZ = Math.atan2(-dx, dy);
        const propOff = makeOffsetGroup(propPivot, 'prop_stick_offset', { rot: [0, 0, stickAngleZ] });
        const stickGeo = makeLatheProfile([[0, 0], [0.013 * S, 0.01 * S], [0.011 * S, stickLen * 0.90], [0.008 * S, stickLen], [0, stickLen]], 8);
        const stickMesh = makeMesh('piano_prop_stick', stickGeo, matLacquer);
        const stickTip = makeMesh('piano_prop_stick_tip', makeRoundedBox(0.024 * S, 0.028 * S, 0.024 * S, 0.006 * S, 1, 2.5), matBrass);
        stickTip.position.set(0, stickLen - 0.012 * S, 0);
        propOff.add(stickMesh, stickTip);
        stickGeo.dispose();
    } else {
        const propOff = makeOffsetGroup(propPivot, 'prop_stick_offset', { rot: [-Math.PI * 0.5, 0, 0] });
        const stickGeo = makeLatheProfile([[0, 0], [0.012 * S, 0.01 * S], [0.009 * S, 0.52 * S], [0, 0.52 * S]], 8);
        const stickMesh = makeMesh('piano_prop_stick', stickGeo, matLacquer);
        propOff.add(stickMesh);
        stickGeo.dispose();
    }

    const legBotClear = 0.068 * S;
    const legColH = L.rimBotY - legBotClear + 0.02 * S;
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLegBot, 0], [L.rLegBot * 1.15, 0.04 * S],
        [L.rLegBot * 1.05, 0.08 * S], [L.rLegTop * 0.92, legColH * 0.84],
        [L.rLegTop * 1.15, legColH * 0.90], [L.rLegTop, legColH], [0, legColH]
    ], 12);
    const casterGeo = makeLatheProfile([
        [0, 0], [L.rCaster * 0.95, 0.006 * S], [L.rCaster * 0.95, 0.028 * S],
        [L.rLegBot * 1.15, 0.042 * S], [L.rLegBot * 1.15, 0.072 * S], [0, 0.072 * S]
    ], 10);

    const legCoords = [
        { tag: 'fl', x: -L.halfW + 0.14 * S, z: L.zRimFront - 0.08 * S },
        { tag: 'fr', x: L.halfW - 0.14 * S, z: L.zRimFront - 0.08 * S },
        { tag: 'rear', x: -0.22 * S, z: L.zTail + 0.24 * S }
    ];
    for (const lc of legCoords) {
        const block = makeMesh(`piano_leg_block_${lc.tag}`, makeRoundedBox(0.14 * S, 0.055 * S, 0.14 * S, 0.012 * S, 1, 2.5), matLacquer);
        block.position.set(lc.x, L.rimBotY - 0.015 * S, lc.z);
        const leg = markNamedPart(makeMesh(`piano_leg_${lc.tag}`, legGeo, matLacquer));
        leg.position.set(lc.x, legBotClear, lc.z);
        const caster = makeMesh(`piano_caster_${lc.tag}`, casterGeo, matBrass);
        caster.position.set(lc.x, 0.012 * S, lc.z);
        const wheel = makeMesh(`piano_caster_wheel_${lc.tag}`, makeRoundedBox(0.022 * S, 0.036 * S, 0.036 * S, 0.010 * S, 1, 2.5), matBrass);
        wheel.position.set(lc.x, 0.018 * S, lc.z - 0.008 * S);
        animGroup.add(block, leg, caster, wheel);
    }
    legGeo.dispose();
    casterGeo.dispose();

    const lyreBox = markNamedPart(makeMesh('piano_pedal_lyre_box', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.095 * S, 0.095 * S, 0.014 * S, 2, 2.5)), matLacquer));
    lyreBox.position.set(0, L.lyreBoxY, L.lyreZ);
    animGroup.add(lyreBox);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        makeStrutBetween(`piano_lyre_pillar_${tag}`, [sgn * 0.085 * S, L.lyreBoxY + 0.03 * S, L.lyreZ], [sgn * 0.085 * S, L.rimBotY + 0.02 * S, L.lyreZ], 0.016 * S, matLacquer, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`piano_lyre_brace_${tag}`, [sgn * 0.09 * S, L.lyreBoxY + 0.04 * S, L.lyreZ - 0.02 * S], [sgn * 0.16 * S, L.rimBotY + 0.02 * S, L.lyreZ - 0.42 * S], 0.009 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
    }
    for (const px of [-0.045 * S, 0, 0.045 * S]) {
        makeStrutBetween(`piano_lyre_rod_${px > 0 ? 'r' : px < 0 ? 'l' : 'c'}`, [px, L.lyreBoxY + 0.04 * S, L.lyreZ - 0.015 * S], [px, L.rimBotY + 0.01 * S, L.lyreZ - 0.015 * S], 0.005 * S, matBrass, { parent: animGroup });
    }

    const pedalOffsets = [{ tag: 'una_corda', x: -0.065 * S }, { tag: 'sostenuto', x: 0 }];
    for (const pd of pedalOffsets) {
        const pedal = makeMesh(`piano_pedal_${pd.tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.014 * S, 0.145 * S, 0.006 * S, 1, 2.5)), matBrass);
        pedal.position.set(pd.x, L.lyreBoxY - 0.012 * S, L.lyreZ + 0.085 * S);
        pedal.rotation.x = 0.08;
        animGroup.add(pedal);
    }
    const sustainPivot = markNamedPart(mountPivotAtLocal('sustain_pedal_pivot', animGroup, [0.065 * S, L.lyreBoxY - 0.006 * S, L.lyreZ + 0.02 * S], {
        role: 'pedal_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 14] }, defaultOpenRatio: 0
    }));
    const sustainPedal = makeMesh('piano_pedal_sustain', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.014 * S, 0.145 * S, 0.006 * S, 1, 2.5)), matBrass);
    sustainPedal.position.set(0, -0.006 * S, 0.065 * S);
    sustainPedal.rotation.x = 0.08;
    sustainPivot.add(sustainPedal);

    let benchGroup = null;
    if (hasBench) {
        benchGroup = makeGroup('piano_bench_group');
        const apronH = 0.075 * S;
        const cushionH = 0.078 * S;
        const apronY = L.benchSeatY - cushionH - apronH * 0.5 + 0.01 * S;
        const benchApron = markNamedPart(makeMesh('piano_bench_apron', bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, apronH, L.benchD, 0.012 * S, 2, 2.5)), matLacquer));
        benchApron.position.set(0, apronY, L.benchZ);
        const benchCushion = markNamedPart(makeMesh('piano_bench_cushion', makeRoundedBox(L.benchW + 0.02 * S, cushionH, L.benchD + 0.02 * S, 0.032 * S, 3, 2.25), matLeather));
        benchCushion.position.set(0, L.benchSeatY - cushionH * 0.5, L.benchZ);
        benchGroup.add(benchApron, benchCushion);

        for (const bx of [-0.22 * S, 0, 0.22 * S]) {
            for (const bz of [-0.07 * S, 0.07 * S]) {
                const btn = makeMesh(`piano_bench_tuft_${bx > 0 ? 'r' : bx < 0 ? 'l' : 'c'}_${bz > 0 ? 'f' : 'b'}`, new THREE.SphereGeometry(0.011 * S, 8, 6), matBrass);
                btn.scale.set(1, 0.45, 1);
                btn.position.set(bx, L.benchSeatY - 0.002 * S, L.benchZ + bz);
                benchGroup.add(btn);
            }
        }

        const bLegH = apronY - apronH * 0.5 + 0.025 * S;
        const bLegGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.019 * S, 0.05 * S], [0.028 * S, bLegH], [0, bLegH]], 10);
        const bFerGeo = makeLatheProfile([[0, 0], [0.017 * S, 0], [0.020 * S, 0.052 * S], [0, 0.052 * S]], 10);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const lx = sx * (L.benchW * 0.5 - 0.06 * S);
                const lz = L.benchZ + sz * (L.benchD * 0.5 - 0.06 * S);
                const tag = `${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`;
                const bLeg = makeMesh(`piano_bench_leg_${tag}`, bLegGeo, matLacquer);
                bLeg.position.set(lx, 0, lz);
                const bFer = makeMesh(`piano_bench_ferrule_${tag}`, bFerGeo, matBrass);
                bFer.position.set(lx, 0, lz);
                benchGroup.add(bLeg, bFer);
            }
            const knob = makeMesh(`piano_bench_knob_${sx > 0 ? 'r' : 'l'}`, new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.032 * S, 10), matBrass);
            knob.rotation.z = Math.PI * 0.5;
            knob.position.set(sx * (L.benchW * 0.5 + 0.012 * S), apronY, L.benchZ);
            benchGroup.add(knob);
        }
        bLegGeo.dispose();
        bFerGeo.dispose();
        animGroup.add(benchGroup);
    }

    addSocket('tabletop_center', animGroup, [0, L.keybedY + 0.03 * S, L.keybedZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('seat_point', animGroup, [0, L.benchSeatY, L.benchZ], [0, Math.PI, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('top_stack', lidOff, [L.halfW * 0.95, L.lidThick + 0.01 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [-0.10 * S, L.soundboardY + 0.06 * S, -0.18 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addAutoCollider([rimMesh, keybedMesh], { name: 'col_piano_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(lidMesh, { name: 'col_piano_lid', type: 'box', parentNode: lidOff, layer: 'prop' });
    if (benchGroup) {
        addAutoCollider(benchGroup, { name: 'col_piano_bench', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}