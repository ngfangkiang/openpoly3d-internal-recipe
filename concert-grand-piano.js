// Asset: concert_grand_piano | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted concert grand piano with hollow rim, cast-iron harp, overstrung strings, articulated lid/fallboard/music desk, pedal lyre & optional tufted bench.
export const meta = {
    id: 'concert_grand_piano',
    name: 'Concert Grand Piano',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'openable_lid', 'seating_bench', 'surface_placement'],
    sceneTags: ['piano', 'concert', 'grand_piano', 'music', 'stage', 'instrument', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ebony_gloss', options: ['ebony_gloss', 'mahogany_royal', 'ivory_gala'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 2.15, min: 1.65, max: 2.55, step: 0.15 },
        hasConcertBench: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.7, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ebony Concert Grand', values: { colorway: 'ebony_gloss', accentColor: '', bodyLength: 2.15, hasConcertBench: true, openAmount: 0.7, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Closed Baby Grand', values: { colorway: 'mahogany_royal', accentColor: '', bodyLength: 1.65, hasConcertBench: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Full Symphony Stage', values: { colorway: 'ebony_gloss', accentColor: '#D4A24C', bodyLength: 2.55, hasConcertBench: true, openAmount: 1.0, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Recital Night Spotlight', values: { colorway: 'ebony_gloss', accentColor: '#FF9E2C', bodyLength: 2.15, hasConcertBench: true, openAmount: 0.8, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Ivory Gala Salon', values: { colorway: 'ivory_gala', accentColor: '#FFE082', bodyLength: 1.95, hasConcertBench: false, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stage_concert_spotlight', 'acoustic_cello_stand', 'orchestra_conductor_podium', 'vintage_stage_microphone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ebony_gloss', 'mahogany_royal', 'ivory_gala'], 'ebony_gloss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.65, 2.55, 2.15);
    const hasConcertBench = options.hasConcertBench !== undefined ? Boolean(options.hasConcertBench) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.7);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasConcertBench, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ebony_gloss: { body: '#1C1F26', trim: '#D4A24C', harp: '#C89B42', wood: '#C89352', felt: '#9E1F2E', leather: '#242226', glow: '#FF9E2C' },
        mahogany_royal: { body: '#5A2218', trim: '#D9AA52', harp: '#CDA046', wood: '#D2A05E', felt: '#8C1B28', leather: '#4A2B1C', glow: '#FFB74D' },
        ivory_gala: { body: '#F2ECE1', trim: '#D4A24C', harp: '#D2A64F', wood: '#D9AE70', felt: '#B02A3A', leather: '#E6DAC6', glow: '#FFE082' }
    };
    const pal = PALETTES[colorway] || PALETTES.ebony_gloss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const caseW = 1.52 * S;
    const caseHalfW = caseW * 0.5;
    const bodyL = bodyLength * S;
    const rimFrontZ = 0.24 * S;
    const keybedD = 0.30 * S;
    const keybedFrontZ = rimFrontZ + keybedD;
    const tailEndZ = keybedFrontZ - bodyL;
    const rimH = 0.29 * S;
    const rimBotY = 0.71 * S;
    const rimTopY = rimBotY + rimH;

    const L = strictLayout({
        S, caseW, caseHalfW, bodyL, rimFrontZ, keybedD, keybedFrontZ, tailEndZ,
        rimH, rimBotY, rimTopY,
        rimWallThick: 0.058 * S,
        soundboardY: rimBotY + 0.055 * S,
        harpY: rimBotY + 0.145 * S,
        keybedBotY: 0.655 * S,
        keybedTopY: 0.735 * S,
        keybedCenterZ: rimFrontZ + keybedD * 0.5,
        lidThick: 0.032 * S,
        lidHingeX: -caseHalfW + 0.022 * S,
        lidHingeZ: (rimFrontZ + tailEndZ) * 0.5,
        lidOpenRad: openAmount * 0.60,
        fallboardOpenRad: openAmount * 1.48,
        deskStandFrac: clamp(openAmount / 0.30, 0.0, 1.0, 1.0),
        benchW: 0.86 * S,
        benchD: 0.38 * S,
        benchSeatY: 0.48 * S,
        benchZ: keybedFrontZ + 0.34 * S,
        rCaster: 0.032 * S,
        rTail: caseHalfW * 0.44,
        smooth: roleProfile.smoothness || 2.45
    });

    const matCase = makeMat('mat_piano_case', 'primary_surface', {
        color: pal.body, roughness: 0.14, metalness: 0.08,
        clearcoat: 0.85, clearcoatRoughness: 0.08, hdrClearcoat: 0.92, hdrClearcoatRoughness: 0.06
    });
    const matBrass = makeMat('mat_piano_brass', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHarp = makeMat('mat_piano_harp', 'metal_hardware', {
        color: pal.harp, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matSteel = makeMat('mat_piano_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCopper = makeMat('mat_piano_copper', 'metal_hardware', {
        color: '#B87333', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.85
    });
    const matSoundboard = makeMat('mat_piano_soundboard', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matDarkWood = makeMat('mat_piano_dark_wood', 'wood_natural', {
        color: '#462C1A', roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matFelt = makeMat('mat_piano_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matIvory = makeMat('mat_piano_ivory', 'secondary_trim', {
        color: '#FAF6EE', roughness: 0.30, metalness: 0.02
    });
    const matEbonyKey = makeMat('mat_piano_ebony_key', 'secondary_trim', {
        color: '#191B20', roughness: 0.46, metalness: 0.04
    });
    const matLeather = makeMat('mat_piano_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matGlow = makeMat('mat_piano_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalKeys = makeCanvasDecal('mat_decal_piano_keys', (ctx, w, h) => {
        ctx.fillStyle = '#FCF9F2';
        ctx.fillRect(0, 0, w, h);
        const keyCount = 52;
        const step = w / keyCount;
        ctx.strokeStyle = '#3B3732';
        ctx.lineWidth = Math.max(1.2, w / 340);
        for (let i = 1; i < keyCount; i++) {
            const x = i * step;
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(0,0,0,0.08)';
        ctx.fillRect(0, h * 0.90, w, h * 0.10);
    }, { width: 512, height: 128, roughness: 0.28, metalness: 0.02, transparent: false });

    const decalBrand = makeCanvasDecal('mat_decal_piano_brand', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E0B55E';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E8C06A';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OPENPOLY CONCERT', w * 0.5, h * 0.5, w - 44);
    }, { width: 512, height: 128, roughness: 0.28, metalness: 0.45, alphaTest: 0.2 });

    const decalScore = makeCanvasDecal('mat_decal_sheet_music', (ctx, w, h) => {
        ctx.fillStyle = '#FAF3E0';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C9BBA0';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 0);
        ctx.lineTo(w * 0.5, h);
        ctx.stroke();
        ctx.fillStyle = '#2B2620';
        ctx.font = 'bold 20px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('NOCTURNE OP. 9', w * 0.25, 30, w * 0.42);
        ctx.fillText('ALLEGRO CON BRIO', w * 0.75, 30, w * 0.42);
        ctx.strokeStyle = '#3A342C';
        ctx.lineWidth = 1.6;
        for (let page = 0; page < 2; page++) {
            const x0 = page === 0 ? 22 : w * 0.5 + 22;
            const x1 = page === 0 ? w * 0.5 - 22 : w - 22;
            for (let staff = 0; staff < 4; staff++) {
                const yBase = 56 + staff * 54;
                for (let ln = 0; ln < 5; ln++) {
                    const y = yBase + ln * 6;
                    ctx.beginPath();
                    ctx.moveTo(x0, y);
                    ctx.lineTo(x1, y);
                    ctx.stroke();
                }
                for (let n = 0; n < 7; n++) {
                    const nx = x0 + 18 + n * ((x1 - x0 - 36) / 6);
                    const ny = yBase + ((n * 7 + staff * 3 + page * 5) % 5) * 6;
                    ctx.fillStyle = '#221E1A';
                    ctx.beginPath();
                    ctx.ellipse(nx, ny, 4.5, 3.2, -0.35, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.beginPath();
                    ctx.moveTo(nx + 4, ny);
                    ctx.lineTo(nx + 4, ny - 16);
                    ctx.stroke();
                }
            }
        }
    }, { width: 512, height: 256, roughness: 0.84, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ebony_gloss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_piano_case) matByName.mat_piano_case.color.set(p.body);
        if (matByName.mat_piano_brass) matByName.mat_piano_brass.color.set(p.trim);
        if (matByName.mat_piano_harp) matByName.mat_piano_harp.color.set(p.harp);
        if (matByName.mat_piano_soundboard) matByName.mat_piano_soundboard.color.set(p.wood);
        if (matByName.mat_piano_felt) matByName.mat_piano_felt.color.set(p.felt);
        if (matByName.mat_piano_leather) matByName.mat_piano_leather.color.set(p.leather);
        if (matByName.mat_piano_lamp_glow) {
            matByName.mat_piano_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_piano_lamp_glow, g, 0.22);
            setNightEmissive(matByName.mat_piano_lamp_glow, g, 1.55);
        }
    });

    const buildGrandContour = (inset = 0, shiftX = 0, shiftV = 0) => {
        const hw = Math.max(0.20 * S, L.caseHalfW - inset);
        const vFront = -L.rimFrontZ + inset;
        const vTail = -L.tailEndZ - inset;
        const rT = Math.max(0.12 * S, L.rTail - inset);
        const tailCx = -hw + rT;
        const tailCv = vTail - rT;
        const pts = [];
        pts.push([-hw + shiftX, vFront + shiftV]);
        pts.push([-hw + shiftX, tailCv + shiftV]);
        const tailSteps = 10;
        for (let i = 1; i <= tailSteps; i++) {
            const ang = Math.PI - (i / tailSteps) * Math.PI;
            pts.push([tailCx + Math.cos(ang) * rT + shiftX, tailCv + Math.sin(ang) * rT + shiftV]);
        }
        const curveSteps = 12;
        const startX = tailCx + rT;
        const endX = hw;
        const vMid1 = tailCv - (tailCv - vFront) * 0.34;
        const vMid2 = tailCv - (tailCv - vFront) * 0.72;
        const ctrl1X = startX + (endX - startX) * 0.08;
        const ctrl2X = endX - (endX - startX) * 0.05;
        for (let i = 1; i <= curveSteps; i++) {
            const t = i / curveSteps;
            const omt = 1 - t;
            const px = omt * omt * omt * startX + 3 * omt * omt * t * ctrl1X + 3 * omt * t * t * ctrl2X + t * t * t * endX;
            const pv = omt * omt * omt * tailCv + 3 * omt * omt * t * vMid1 + 3 * omt * t * t * vMid2 + t * t * t * vFront;
            pts.push([px + shiftX, pv + shiftV]);
        }
        return pts;
    };

    const outerRimPts = buildGrandContour(0);
    const innerRimPts = buildGrandContour(L.rimWallThick).reverse();

    const rimGeo = makeBeveledExtrude(outerRimPts, L.rimH, 0.010 * S, {
        axis: 'y', bevelSegments: 2, holes: [innerRimPts]
    });
    const rimMesh = markNamedPart(makeMesh('piano_case_rim', rimGeo, matCase));
    rimMesh.position.set(0, L.rimBotY + L.rimH * 0.5, 0);
    animGroup.add(rimMesh);

    const floorPts = buildGrandContour(L.rimWallThick * 0.35);
    const floorGeo = makeBeveledExtrude(floorPts, 0.048 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 });
    const floorMesh = makeMesh('piano_case_bottom', floorGeo, matCase);
    floorMesh.position.set(0, L.rimBotY + 0.024 * S, 0);
    animGroup.add(floorMesh);

    const sbPts = buildGrandContour(L.rimWallThick + 0.006 * S);
    const sbGeo = makeBeveledExtrude(sbPts, 0.024 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 });
    const soundboardMesh = markNamedPart(makeMesh('piano_soundboard', sbGeo, matSoundboard));
    soundboardMesh.position.set(0, L.soundboardY, 0);
    animGroup.add(soundboardMesh);

    for (let i = 0; i < 4; i++) {
        const ribZ = L.rimFrontZ - (0.36 + i * 0.26) * S;
        if (ribZ < L.tailEndZ + 0.25 * S) continue;
        const rib = makeMesh(`soundboard_rib_${i + 1}`, makeRoundedBox(0.54 * S, 0.016 * S, 0.028 * S, 0.004 * S, 1, 2.4), matDarkWood);
        rib.position.set(-0.18 * S, L.soundboardY + 0.016 * S, ribZ);
        rib.rotation.y = 0.42;
        animGroup.add(rib);
    }

    const harpPts = buildGrandContour(L.rimWallThick + 0.042 * S);
    const makeCircleHole = (cx, cv, rHole, seg = 10) => {
        const arr = [];
        for (let i = 0; i < seg; i++) {
            const a = -(i / seg) * Math.PI * 2;
            arr.push([cx + Math.cos(a) * rHole, cv + Math.sin(a) * rHole]);
        }
        return arr;
    };
    const harpHoles = [
        makeCircleHole(-0.26 * S, -L.tailEndZ - 0.56 * S, 0.095 * S),
        makeCircleHole(-0.08 * S, -L.tailEndZ - 0.96 * S, 0.082 * S),
        makeCircleHole(0.14 * S, -L.rimFrontZ + 0.46 * S, 0.072 * S)
    ];
    const harpGeo = makeBeveledExtrude(harpPts, 0.024 * S, 0.005 * S, { axis: 'y', bevelSegments: 1, holes: harpHoles });
    const harpMesh = markNamedPart(makeMesh('piano_cast_iron_harp', bakeConvexEdgeHighlight(harpGeo), matHarp));
    harpMesh.position.set(0, L.harpY, 0);
    animGroup.add(harpMesh);

    const pinblock = makeMesh('piano_pinblock', makeRoundedBox(L.caseW - L.rimWallThick * 2.4, 0.038 * S, 0.16 * S, 0.008 * S, 1, 2.5), matHarp);
    pinblock.position.set(0, L.harpY + 0.024 * S, L.rimFrontZ - 0.14 * S);
    const damperFelt = makeMesh('piano_damper_felt', makeRoundedBox(L.caseW - L.rimWallThick * 2.6, 0.026 * S, 0.048 * S, 0.006 * S, 1, 2.4), matFelt);
    damperFelt.position.set(0, L.harpY + 0.036 * S, L.rimFrontZ - 0.28 * S);
    animGroup.add(pinblock, damperFelt);

    const strutDefs = [
        [[-0.58 * S, L.harpY + 0.028 * S, L.rimFrontZ - 0.18 * S], [-0.52 * S, L.harpY + 0.028 * S, L.tailEndZ + 0.24 * S]],
        [[-0.18 * S, L.harpY + 0.028 * S, L.rimFrontZ - 0.18 * S], [-0.26 * S, L.harpY + 0.028 * S, L.tailEndZ + 0.28 * S]],
        [[0.22 * S, L.harpY + 0.028 * S, L.rimFrontZ - 0.18 * S], [0.02 * S, L.harpY + 0.028 * S, L.tailEndZ + 0.56 * S]]
    ];
    for (let i = 0; i < strutDefs.length; i++) {
        makeStrutBetween(`harp_strut_${i + 1}`, strutDefs[i][0], strutDefs[i][1], 0.015 * S, matHarp, { parent: animGroup, embed: 0.01 * S });
    }

    for (let i = 0; i < 10; i++) {
        const u = i / 9;
        const xStart = -0.10 * S + u * 0.68 * S;
        const xEnd = -0.24 * S + u * 0.72 * S;
        const zEnd = L.tailEndZ + (0.34 + u * 0.62 * (L.bodyL / (2.15 * S))) * S;
        makeStrutBetween(`treble_string_${i + 1}`, [xStart, L.harpY + 0.042 * S, L.rimFrontZ - 0.14 * S], [xEnd, L.harpY + 0.032 * S, zEnd], 0.004 * S, matSteel, { parent: animGroup, radialSeg: 6, shadow: false });
    }
    for (let i = 0; i < 6; i++) {
        const u = i / 5;
        const xStart = -0.60 * S + u * 0.42 * S;
        const xEnd = -0.46 * S + u * 0.34 * S;
        const zEnd = L.tailEndZ + (0.20 + u * 0.16) * S;
        makeStrutBetween(`bass_string_${i + 1}`, [xStart, L.harpY + 0.056 * S, L.rimFrontZ - 0.14 * S], [xEnd, L.harpY + 0.044 * S, zEnd], 0.0055 * S, matCopper, { parent: animGroup, radialSeg: 6, shadow: false });
    }

    const keybedMesh = markNamedPart(makeMesh('piano_keybed', makeRoundedBox(L.caseW + 0.02 * S, L.keybedTopY - L.keybedBotY, L.keybedD + 0.06 * S, 0.016 * S, 2, L.smooth), matCase));
    keybedMesh.position.set(0, (L.keybedBotY + L.keybedTopY) * 0.5, L.keybedCenterZ - 0.02 * S);
    animGroup.add(keybedMesh);

    const cheekW = 0.095 * S;
    const keysW = L.caseW - cheekW * 2 - 0.016 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const cheek = makeMesh(`piano_cheek_${tag}`, makeRoundedBox(cheekW, 0.135 * S, L.keybedD + 0.02 * S, 0.016 * S, 2, L.smooth), matCase);
        cheek.position.set(sgn * (L.caseHalfW - cheekW * 0.5 + 0.008 * S), L.keybedTopY + 0.055 * S, L.keybedCenterZ - 0.01 * S);
        const cheekTrim = makeMesh(`piano_cheek_trim_${tag}`, makeRoundedBox(0.014 * S, 0.06 * S, L.keybedD - 0.06 * S, 0.004 * S, 1, 2.5), matBrass);
        cheekTrim.position.set(sgn * (L.caseHalfW + 0.012 * S), L.keybedTopY + 0.055 * S, L.keybedCenterZ);
        animGroup.add(cheek, cheekTrim);
    }

    const whiteKeysMesh = markNamedPart(makeMesh('piano_white_keys', makeRoundedBox(keysW, 0.028 * S, 0.155 * S, 0.005 * S, 1, 2.5), matIvory));
    whiteKeysMesh.position.set(0, L.keybedTopY + 0.012 * S, L.keybedFrontZ - 0.098 * S);
    animGroup.add(whiteKeysMesh);
    mountSurfaceDecal('decal_white_keys', whiteKeysMesh, decalKeys, [keysW * 0.985, 0.148 * S], { face: '+y', surfaceOffset: 0.003 * S });

    const keyFeltStrip = makeMesh('piano_keybed_felt', makeRoundedBox(keysW, 0.014 * S, 0.018 * S, 0.003 * S, 1, 2.4), matFelt);
    keyFeltStrip.position.set(0, L.keybedTopY + 0.028 * S, L.keybedFrontZ - 0.182 * S);
    animGroup.add(keyFeltStrip);

    const blackPattern = [1, 2, 4, 5, 6];
    const octaveCount = 7;
    const octaveW = keysW / octaveCount;
    const sharpW = octaveW / 12.2;
    const sharpGeo = makeRoundedBox(sharpW, 0.018 * S, 0.092 * S, 0.003 * S, 1, 2.5);
    for (let oct = 0; oct < octaveCount; oct++) {
        const octStartX = -keysW * 0.5 + oct * octaveW;
        for (let k = 0; k < blackPattern.length; k++) {
            const bx = octStartX + (blackPattern[k] / 7.0) * octaveW;
            const sharp = makeMesh(`piano_black_key_${oct}_${k}`, sharpGeo, matEbonyKey, false);
            sharp.position.set(bx, L.keybedTopY + 0.032 * S, L.keybedFrontZ - 0.128 * S);
            animGroup.add(sharp);
        }
    }
    sharpGeo.dispose();

    const fallboardPivot = markNamedPart(mountPivotAtLocal('fallboard_pivot', animGroup, [0, L.keybedTopY + 0.088 * S, L.rimFrontZ + 0.048 * S], {
        role: 'hinge_fallboard', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const fallboardOff = makeOffsetGroup(fallboardPivot, 'fallboard_open_offset', { rot: [-L.fallboardOpenRad, 0, 0] });
    const fallboardMain = makeMesh('piano_fallboard_panel', makeRoundedBox(keysW + 0.01 * S, 0.032 * S, 0.195 * S, 0.010 * S, 2, L.smooth), matCase);
    fallboardMain.position.set(0, -0.025 * S, 0.10 * S);
    const fallboardLip = makeMesh('piano_fallboard_lip', makeRoundedBox(keysW + 0.01 * S, 0.048 * S, 0.024 * S, 0.008 * S, 1, 2.5), matCase);
    fallboardLip.position.set(0, -0.048 * S, 0.192 * S);
    const fallboardLock = makeMesh('piano_fallboard_lock', makeRoundedBox(0.044 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.5), matBrass);
    fallboardLock.position.set(0, -0.046 * S, 0.206 * S);
    fallboardOff.add(fallboardMain, fallboardLip, fallboardLock);
    mountSurfaceDecal('decal_fallboard_brand', fallboardMain, decalBrand, [0.36 * S, 0.072 * S], {
        face: '-y', surfaceOffset: 0.004 * S, parent: fallboardOff
    });

    const deskPivot = markNamedPart(mountPivotAtLocal('music_desk_pivot', animGroup, [0, L.rimTopY - 0.02 * S, L.rimFrontZ - 0.02 * S], {
        role: 'hinge_music_desk', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-75, 0] }, defaultOpenRatio: L.deskStandFrac
    }));
    const deskFoldAngle = (1.0 - L.deskStandFrac) * 1.42;
    const deskOff = makeOffsetGroup(deskPivot, 'music_desk_offset', { rot: [-deskFoldAngle, 0, 0] });
    const deskLedge = makeMesh('piano_music_ledge', makeRoundedBox(0.76 * S, 0.020 * S, 0.056 * S, 0.006 * S, 1, 2.5), matCase);
    deskLedge.position.set(0, 0.012 * S, 0.022 * S);
    const deskBack = makeMesh('piano_music_desk_frame', makeRoundedBox(0.72 * S, 0.24 * S, 0.018 * S, 0.008 * S, 2, L.smooth), matCase);
    deskBack.position.set(0, 0.132 * S, -0.006 * S);
    deskBack.rotation.x = -0.20;
    const deskTrim = makeMesh('piano_music_desk_trim', makeRoundedBox(0.64 * S, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.5), matBrass);
    deskTrim.position.set(0, 0.246 * S, -0.028 * S);
    const sheetBook = makeMesh('piano_sheet_music', makeRoundedBox(0.46 * S, 0.21 * S, 0.010 * S, 0.003 * S, 1, 2.4), matIvory);
    sheetBook.position.set(0, 0.125 * S, 0.010 * S);
    sheetBook.rotation.x = -0.20;
    deskOff.add(deskLedge, deskBack, deskTrim, sheetBook);
    mountSurfaceDecal('decal_sheet_music', sheetBook, decalScore, [0.44 * S, 0.195 * S], {
        face: '+z', surfaceOffset: 0.003 * S, parent: deskOff
    });

    const lampHood = makeMesh('piano_music_lamp_hood', makeRoundedBox(0.28 * S, 0.026 * S, 0.044 * S, 0.010 * S, 2, 2.5), matBrass);
    lampHood.position.set(0, 0.278 * S, -0.002 * S);
    const lampBulb = makeMesh('piano_music_lamp_glow', makeRoundedBox(0.24 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.4), matGlow, false);
    lampBulb.position.set(0, 0.264 * S, 0.002 * S);
    makeStrutBetween('piano_music_lamp_stem', [0, 0.242 * S, -0.028 * S], [0, 0.276 * S, -0.014 * S], 0.008 * S, matBrass, { parent: deskOff });
    deskOff.add(lampHood, lampBulb);

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.lidHingeX, L.rimTopY + 0.008 * S, L.lidHingeZ], {
        role: 'hinge_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [0, 42] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [0, 0, L.lidOpenRad] });
    const lidPts = buildGrandContour(-0.008 * S, -L.lidHingeX, L.lidHingeZ);
    const lidGeo = makeBeveledExtrude(lidPts, L.lidThick, 0.008 * S, { axis: 'y', bevelSegments: 2 });
    const lidMesh = markNamedPart(makeMesh('piano_grand_lid', lidGeo, matCase));
    lidMesh.position.set(0, L.lidThick * 0.5, 0);
    lidOff.add(lidMesh);

    for (let i = 0; i < 3; i++) {
        const hz = -L.lidHingeZ + L.rimFrontZ - (0.28 + i * ((L.bodyL - 0.85 * S) * 0.45));
        const hinge = makeMesh(`lid_brass_hinge_${i + 1}`, makeRoundedBox(0.056 * S, 0.014 * S, 0.072 * S, 0.004 * S, 1, 2.5), matBrass);
        hinge.position.set(0.012 * S, 0.006 * S, hz);
        lidOff.add(hinge);
    }

    if (openAmount > 0.06) {
        const propBaseX = L.caseHalfW - 0.075 * S;
        const propZ = L.rimFrontZ - 0.42 * S;
        const dx = propBaseX - L.lidHingeX;
        const lidLocalX = dx * 0.88;
        const tipX = L.lidHingeX + Math.cos(L.lidOpenRad) * lidLocalX;
        const tipY = L.rimTopY + 0.008 * S + Math.sin(L.lidOpenRad) * lidLocalX;
        makeStrutBetween('piano_lid_prop_stick', [propBaseX, L.rimTopY - 0.04 * S, propZ], [tipX, tipY, propZ], [0.014 * S, 0.011 * S], matCase, { parent: animGroup, embed: 0.012 * S });
        const propCup = makeMesh('piano_lid_prop_cup', makeRoundedBox(0.044 * S, 0.022 * S, 0.044 * S, 0.006 * S, 1, 2.5), matBrass);
        propCup.position.set(propBaseX, L.rimTopY - 0.02 * S, propZ);
        animGroup.add(propCup);
    }

    const legTopY = L.rimBotY + 0.02 * S;
    const legClearY = L.rCaster * 2.1;
    const legH = legTopY - legClearY;
    const legProfile = [
        [0, 0], [0.032 * S, 0], [0.038 * S, 0.06 * S], [0.034 * S, 0.14 * S],
        [0.056 * S, legH * 0.72], [0.068 * S, legH * 0.90], [0.078 * S, legH], [0, legH]
    ];
    const legGeo = makeLatheProfile(legProfile, 12);
    const ferruleGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.040 * S, 0.065 * S], [0, 0.065 * S]], 12);
    const wheelGeo = makeLatheProfile([[0, -0.012 * S], [L.rCaster, -0.012 * S], [L.rCaster, 0.012 * S], [0, 0.012 * S]], 12);

    const legCoords = [
        { tag: 'front_l', x: -L.caseHalfW + 0.16 * S, z: L.rimFrontZ + 0.08 * S },
        { tag: 'front_r', x: L.caseHalfW - 0.16 * S, z: L.rimFrontZ + 0.08 * S },
        { tag: 'rear_tail', x: -L.caseHalfW + L.rTail + 0.04 * S, z: L.tailEndZ + L.rTail + 0.04 * S }
    ];
    for (const lc of legCoords) {
        const legBlock = makeMesh(`piano_leg_block_${lc.tag}`, makeRoundedBox(0.16 * S, 0.065 * S, 0.16 * S, 0.012 * S, 1, 2.5), matCase);
        legBlock.position.set(lc.x, L.rimBotY - 0.018 * S, lc.z);
        const leg = markNamedPart(makeMesh(`piano_leg_${lc.tag}`, legGeo, matCase));
        leg.position.set(lc.x, legClearY, lc.z);
        const ferrule = makeMesh(`piano_leg_ferrule_${lc.tag}`, ferruleGeo, matBrass);
        ferrule.position.set(lc.x, legClearY, lc.z);
        const casterFork = makeMesh(`piano_caster_fork_${lc.tag}`, makeRoundedBox(0.036 * S, 0.048 * S, 0.048 * S, 0.008 * S, 1, 2.4), matBrass);
        casterFork.position.set(lc.x, L.rCaster + 0.022 * S, lc.z);
        const casterWheel = makeMesh(`piano_caster_wheel_${lc.tag}`, wheelGeo, matBrass);
        casterWheel.rotation.z = Math.PI * 0.5;
        casterWheel.position.set(lc.x, L.rCaster, lc.z);
        animGroup.add(legBlock, leg, ferrule, casterFork, casterWheel);
    }
    legGeo.dispose(); ferruleGeo.dispose(); wheelGeo.dispose();

    const beamY = L.rimBotY - 0.025 * S;
    makeStrutBetween('piano_under_beam_l', [legCoords[0].x, beamY, legCoords[0].z], [legCoords[2].x, beamY, legCoords[2].z], 0.026 * S, matDarkWood, { parent: animGroup });
    makeStrutBetween('piano_under_beam_r', [legCoords[1].x, beamY, legCoords[1].z], [legCoords[2].x, beamY, legCoords[2].z], 0.026 * S, matDarkWood, { parent: animGroup });
    makeStrutBetween('piano_under_beam_f', [legCoords[0].x, beamY, legCoords[0].z], [legCoords[1].x, beamY, legCoords[1].z], 0.026 * S, matDarkWood, { parent: animGroup });

    const lyreZ = L.rimFrontZ + 0.02 * S;
    const lyreBoxY = 0.095 * S;
    const lyreTopY = L.rimBotY - 0.01 * S;
    const lyreBox = markNamedPart(makeMesh('piano_pedal_lyre_box', makeRoundedBox(0.28 * S, 0.095 * S, 0.095 * S, 0.014 * S, 2, L.smooth), matCase));
    lyreBox.position.set(0, lyreBoxY, lyreZ);
    const lyreTopBlock = makeMesh('piano_lyre_top_block', makeRoundedBox(0.32 * S, 0.055 * S, 0.11 * S, 0.012 * S, 1, 2.5), matCase);
    lyreTopBlock.position.set(0, lyreTopY - 0.02 * S, lyreZ);
    animGroup.add(lyreBox, lyreTopBlock);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        makeStrutBetween(`piano_lyre_pillar_${tag}`, [sgn * 0.098 * S, lyreBoxY + 0.02 * S, lyreZ], [sgn * 0.112 * S, lyreTopY - 0.01 * S, lyreZ], [0.022 * S, 0.025 * S], matCase, { parent: animGroup });
        makeStrutBetween(`piano_lyre_brace_${tag}`, [sgn * 0.08 * S, lyreBoxY + 0.02 * S, lyreZ - 0.03 * S], [sgn * 0.14 * S, lyreTopY - 0.02 * S, lyreZ - 0.42 * S], 0.011 * S, matBrass, { parent: animGroup });
    }
    const pedalNames = ['una_corda', 'sostenuto', 'damper'];
    for (let i = 0; i < 3; i++) {
        const px = (i - 1) * 0.072 * S;
        const pedal = makeMesh(`piano_pedal_${pedalNames[i]}`, bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.016 * S, 0.135 * S, 0.006 * S, 1, 2.5)), matBrass);
        pedal.position.set(px, lyreBoxY - 0.012 * S, lyreZ + 0.078 * S);
        pedal.rotation.x = 0.08;
        makeStrutBetween(`piano_pedal_rod_${i + 1}`, [px, lyreBoxY + 0.03 * S, lyreZ], [px, lyreTopY, lyreZ], 0.0065 * S, matBrass, { parent: animGroup, radialSeg: 6 });
        animGroup.add(pedal);
    }

    let benchGroup = null;
    if (hasConcertBench) {
        benchGroup = markNamedPart(makeGroup('piano_concert_bench'));
        const apronH = 0.072 * S;
        const cushionH = 0.068 * S;
        const apronY = L.benchSeatY - cushionH - apronH * 0.5 + 0.012 * S;
        const benchApron = makeMesh('bench_frame_apron', makeRoundedBox(L.benchW, apronH, L.benchD, 0.014 * S, 2, L.smooth), matCase);
        benchApron.position.set(0, apronY, L.benchZ);
        const benchCushion = markNamedPart(makeMesh('bench_tufted_cushion', makeRoundedBox(L.benchW + 0.02 * S, cushionH, L.benchD + 0.02 * S, 0.028 * S, 3, 2.25), matLeather));
        benchCushion.position.set(0, L.benchSeatY - cushionH * 0.5, L.benchZ);
        benchGroup.add(benchApron, benchCushion);

        const tuftGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        for (let ix = -1; ix <= 1; ix++) {
            for (const iz of [-1, 1]) {
                const tuft = makeMesh(`bench_tuft_${ix + 1}_${iz > 0 ? 'f' : 'b'}`, tuftGeo, matLeather, false);
                tuft.scale.set(1, 0.45, 1);
                tuft.position.set(ix * 0.24 * S, L.benchSeatY - 0.003 * S, L.benchZ + iz * 0.085 * S);
                benchGroup.add(tuft);
            }
        }
        tuftGeo.dispose();

        const bLegH = apronY - apronH * 0.5 + 0.02 * S;
        const bLegGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.020 * S, 0.05 * S], [0.030 * S, bLegH], [0, bLegH]], 10);
        const bFerGeo = makeLatheProfile([[0, 0], [0.017 * S, 0], [0.021 * S, 0.055 * S], [0, 0.055 * S]], 10);
        const knobGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.026 * S, 0.026 * S], [0.016 * S, 0.034 * S], [0, 0.034 * S]], 10);
        for (const sx of [-1, 1]) {
            const knob = makeMesh(`bench_adjust_knob_${sx > 0 ? 'r' : 'l'}`, knobGeo, matBrass);
            knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            knob.position.set(sx * (L.benchW * 0.5 - 0.004 * S), apronY, L.benchZ);
            benchGroup.add(knob);
            for (const sz of [-1, 1]) {
                const lx = sx * (L.benchW * 0.5 - 0.055 * S);
                const lz = L.benchZ + sz * (L.benchD * 0.5 - 0.055 * S);
                const bLeg = makeMesh(`bench_leg_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, bLegGeo, matCase);
                bLeg.position.set(lx, 0, lz);
                const bFer = makeMesh(`bench_ferrule_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, bFerGeo, matBrass);
                bFer.position.set(lx, 0, lz);
                benchGroup.add(bLeg, bFer);
            }
        }
        bLegGeo.dispose(); bFerGeo.dispose(); knobGeo.dispose();
        animGroup.add(benchGroup);
    }

    addSocket('tabletop_center', animGroup, [0, L.keybedTopY + 0.012 * S, L.keybedCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', lidOff, [L.caseHalfW * 0.72, L.lidThick, -L.bodyL * 0.14], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [-0.12 * S, L.harpY + 0.04 * S, (L.rimFrontZ + L.tailEndZ) * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('seat_point', animGroup, [0, L.benchSeatY, L.benchZ], [0, Math.PI, 0], { accepts: ['character_rider', 'prop_small'] });

    addAutoCollider([rimMesh, keybedMesh, lyreBox], { name: 'col_piano_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(lidMesh, { name: 'col_piano_lid', type: 'box', parentNode: lidOff, layer: 'prop' });
    if (benchGroup) {
        addAutoCollider(benchGroup, { name: 'col_piano_bench', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}