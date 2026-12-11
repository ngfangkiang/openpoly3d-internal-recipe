// Asset: burr_interlocking_puzzle | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Classic 6-piece wooden Kongming interlocking burr puzzle with sliding key bar, brass inlays, luminous chamber core, and velvet display plinth.

export const meta = {
    id: 'burr_interlocking_puzzle',
    name: 'Burr Interlocking Puzzle',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tabletop_puzzle', 'interlocking_mechanism'],
    sceneTags: ['puzzle', 'burr', 'interlocking', 'kongming_lock', 'boardgame', 'wooden_toy', 'brainteaser', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heirloom_wood', options: ['heirloom_wood', 'jade_lacquer', 'royal_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barLengthRatio: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.2, step: 0.4 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        keySlideRatio: { type: 'number', group: 'state', default: 0.20, min: 0.0, max: 0.75, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heirloom Walnut Burr', values: { colorway: 'heirloom_wood', accentColor: '', barLengthRatio: 4.4, hasDisplayStand: true, keySlideRatio: 0.20, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pocket Lock', values: { colorway: 'royal_ebony', accentColor: '', barLengthRatio: 3.6, hasDisplayStand: false, keySlideRatio: 0.0, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Master Display', values: { colorway: 'heirloom_wood', accentColor: '', barLengthRatio: 5.2, hasDisplayStand: true, keySlideRatio: 0.35, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Luminous Jade Chamber', values: { colorway: 'jade_lacquer', accentColor: '#00E5FF', barLengthRatio: 4.4, hasDisplayStand: true, keySlideRatio: 0.65, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Standalone Amber Lock', values: { colorway: 'jade_lacquer', accentColor: '#FF9E2C', barLengthRatio: 4.8, hasDisplayStand: false, keySlideRatio: 0.45, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_tangram_tray', 'brass_compass_dice_tower', 'carved_chess_knight_piece', 'bamboo_mahjong_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heirloom_wood', 'jade_lacquer', 'royal_ebony'], 'heirloom_wood');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barLengthRatio = clamp(options.barLengthRatio, 3.6, 5.2, 4.4);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const keySlideRatio = clamp(options.keySlideRatio, 0.0, 0.75, 0.20);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, barLengthRatio, hasDisplayStand, keySlideRatio, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        heirloom_wood: {
            woodX: '#8C5832',
            woodY: '#C79256',
            woodZ: '#5A3822',
            stand: '#684126',
            velvet: '#7A2332',
            brass: '#D8A648',
            core: '#FF9E2C'
        },
        jade_lacquer: {
            woodX: '#2F6F58',
            woodY: '#5AA482',
            woodZ: '#23493C',
            stand: '#2D3A3E',
            velvet: '#1E2E3B',
            brass: '#DFB660',
            core: '#00E5FF'
        },
        royal_ebony: {
            woodX: '#443938',
            woodY: '#A87C4F',
            woodZ: '#2E272B',
            stand: '#332B2E',
            velvet: '#2C4278',
            brass: '#E2B854',
            core: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heirloom_wood;
    const coreHex = resolveHex(accentColor, pal.core);

    const unit = 0.064 * S;
    const gap = 0.004 * S;
    const barW = unit - gap;
    const halfW = barW * 0.5;
    const barLen = unit * barLengthRatio;
    const halfL = barLen * 0.5;
    const footH = 0.016 * S;
    const standH = 0.044 * S;
    const standW = Math.max(barLen * 0.84, 0.24 * S);
    const standD = Math.max(barLen * 0.78, 0.22 * S);
    const standTopY = hasDisplayStand ? (footH + standH) : 0;
    const centerY = hasDisplayStand ? (standTopY + halfL + 0.016 * S) : halfL;
    const maxKeySlide = barLen * 0.42;

    const L = strictLayout({
        S,
        unit,
        gap,
        barW,
        halfW,
        barLen,
        halfL,
        footH,
        standH,
        standW,
        standD,
        standTopY,
        centerY,
        maxKeySlide,
        keySlideOffset: maxKeySlide * keySlideRatio,
        rPin: 0.0055 * S,
        rCore: unit * 0.22,
        rFoot: 0.016 * S,
        rRing: unit * 0.28,
        capThick: 0.010 * S,
        hasDisplayStand
    });

    const matWoodX = makeMat('mat_burr_wood_x', 'wood_natural', {
        color: pal.woodX, roughness: 0.70, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodY = makeMat('mat_burr_wood_y', 'wood_natural', {
        color: pal.woodY, roughness: 0.66, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodZ = makeMat('mat_burr_wood_z', 'wood_natural', {
        color: pal.woodZ, roughness: 0.74, metalness: 0.04, microKind: 'wood', weathering: 'subtle'
    });
    const matStand = makeMat('mat_burr_stand', 'primary_surface', {
        color: pal.stand, roughness: 0.52, metalness: 0.05, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_burr_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_burr_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_burr_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.18,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.38,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matKeySealDecal = makeCanvasDecal('mat_burr_key_seal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#2B1D14';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8BE63';
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.strokeStyle = '#F5DDA0';
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.76, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFE8B0';
        ctx.font = `bold ${Math.round(w * 0.34)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VI', cx, cy + w * 0.02, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.35 });

    const matPlaqueDecal = makeCanvasDecal('mat_burr_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B1F16';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#DFB357';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = '#9B7532';
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#F7E0A3';
        ctx.font = 'bold 48px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BURR LOCK NO. VI', w * 0.5, h * 0.40, w - 72);
        ctx.fillStyle = '#D4A857';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('SIX-PIECE INTERLOCK', w * 0.5, h * 0.70, w - 80);
    }, {
        width: 512, height: 192, transparent: false, roughness: 0.32, metalness: 0.28,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heirloom_wood;
        const glow = rHex(applied.accentColor, p.core);
        if (matByName.mat_burr_wood_x) matByName.mat_burr_wood_x.color.set(p.woodX);
        if (matByName.mat_burr_wood_y) matByName.mat_burr_wood_y.color.set(p.woodY);
        if (matByName.mat_burr_wood_z) matByName.mat_burr_wood_z.color.set(p.woodZ);
        if (matByName.mat_burr_stand) matByName.mat_burr_stand.color.set(p.stand);
        if (matByName.mat_burr_velvet) matByName.mat_burr_velvet.color.set(p.velvet);
        if (matByName.mat_burr_brass) matByName.mat_burr_brass.color.set(p.brass);
        if (matByName.mat_burr_core) {
            matByName.mat_burr_core.color.set(glow);
            setDayEmissive(matByName.mat_burr_core, glow, 0.38);
            setNightEmissive(matByName.mat_burr_core, glow, 1.55);
        }
        if (matByName.mat_burr_plaque_decal) {
            setDayEmissive(matByName.mat_burr_plaque_decal, '#000000', 0.0);
            setNightEmissive(matByName.mat_burr_plaque_decal, glow, 0.32);
        }
    });

    const puzzleGroup = new THREE.Group();
    puzzleGroup.name = 'burr_assembly_group';
    puzzleGroup.position.set(0, L.centerY, 0);
    animGroup.add(puzzleGroup);

    const extrudeOpts = { cornerRadius: 0.003 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true };
    const pinGeo = new THREE.SphereGeometry(L.rPin, 8, 6);

    const addEndCapAndPins = (parent, namePrefix, pos, axis, includePin = true) => {
        const capW = L.barW * 0.90;
        const capD = L.capThick;
        let geo;
        if (axis === 'x') {
            geo = bakeConvexEdgeHighlight(makeRoundedBox(capD, capW, capW, 0.0028 * S, 1, 2.5));
        } else if (axis === 'y') {
            geo = bakeConvexEdgeHighlight(makeRoundedBox(capW, capD, capW, 0.0028 * S, 1, 2.5));
        } else {
            geo = bakeConvexEdgeHighlight(makeRoundedBox(capW, capW, capD, 0.0028 * S, 1, 2.5));
        }
        const cap = makeMesh(`${namePrefix}_cap`, geo, matBrass);
        cap.position.set(pos[0], pos[1], pos[2]);
        parent.add(cap);
        geo.dispose();

        if (includePin) {
            const pin = makeMesh(`${namePrefix}_pin`, pinGeo, matBrass);
            pin.position.set(
                pos[0] + (axis === 'x' ? Math.sign(pos[0] || 1) * capD * 0.42 : 0),
                pos[1] + (axis === 'y' ? Math.sign(pos[1] || 1) * capD * 0.42 : 0),
                pos[2] + (axis === 'z' ? Math.sign(pos[2] || 1) * capD * 0.42 : 0)
            );
            parent.add(pin);
        }
        return cap;
    };

    // 1. X-Axis Bar Pair (Top & Bottom notched along inner Y face)
    const xNotchSpan = L.unit + L.gap * 0.5;
    const xTopPts = [
        [-L.halfL, L.gap * 0.5],
        [-xNotchSpan, L.gap * 0.5],
        [-xNotchSpan, L.unit * 0.5 + L.gap * 0.5],
        [xNotchSpan, L.unit * 0.5 + L.gap * 0.5],
        [xNotchSpan, L.gap * 0.5],
        [L.halfL, L.gap * 0.5],
        [L.halfL, L.unit - L.gap * 0.5],
        [-L.halfL, L.unit - L.gap * 0.5]
    ];
    const barXTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(xTopPts, L.barW, 0.003 * S, extrudeOpts));
    const barXTop = markNamedPart(makeMesh('burr_bar_x_top', barXTopGeo, matWoodX));
    puzzleGroup.add(barXTop);
    barXTopGeo.dispose();

    const xBotPts = [
        [-L.halfL, -L.unit + L.gap * 0.5],
        [L.halfL, -L.unit + L.gap * 0.5],
        [L.halfL, -L.gap * 0.5],
        [xNotchSpan, -L.gap * 0.5],
        [xNotchSpan, -L.unit * 0.5 - L.gap * 0.5],
        [-xNotchSpan, -L.unit * 0.5 - L.gap * 0.5],
        [-xNotchSpan, -L.gap * 0.5],
        [-L.halfL, -L.gap * 0.5]
    ];
    const barXBotGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(xBotPts, L.barW, 0.003 * S, extrudeOpts));
    const barXBot = markNamedPart(makeMesh('burr_bar_x_bot', barXBotGeo, matWoodX));
    puzzleGroup.add(barXBot);
    barXBotGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'px' : 'nx';
        addEndCapAndPins(puzzleGroup, `cap_x_top_${tag}`, [sx * (L.halfL - L.capThick * 0.25), L.unit * 0.5, 0], 'x');
        addEndCapAndPins(puzzleGroup, `cap_x_bot_${tag}`, [sx * (L.halfL - L.capThick * 0.25), -L.unit * 0.5, 0], 'x');
    }

    // 2. Y-Axis Bar Pair (Front & Back notched to clear X-bars and sliding Z-key)
    const yHalfSpan = L.unit * 0.5 + L.gap * 0.5;
    const yOuterThick = L.unit * 0.5 - L.gap;
    const yShaftPts = [
        [-L.halfW, -L.halfL],
        [L.halfW, -L.halfL],
        [L.halfW, -yHalfSpan],
        [-L.gap * 0.5, -yHalfSpan],
        [-L.gap * 0.5, yHalfSpan],
        [L.halfW, yHalfSpan],
        [L.halfW, L.halfL],
        [-L.halfW, L.halfL]
    ];
    const yShaftGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yShaftPts, yOuterThick, 0.0028 * S, extrudeOpts));
    const yShoulderLen = L.halfL - L.unit - L.gap * 0.5 - 0.004 * S;
    const yShoulderGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.barW - 0.006 * S,
        yShoulderLen,
        L.unit * 0.5 + 0.006 * S,
        0.003 * S, 1, 2.4
    ));

    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const shaft = markNamedPart(makeMesh(`burr_bar_y_${tag}`, yShaftGeo, matWoodY));
        shaft.position.set(0, 0, sz * (L.unit * 0.75));
        puzzleGroup.add(shaft);

        for (const sy of [1, -1]) {
            const vTag = sy > 0 ? 'top' : 'bot';
            const shoulder = makeMesh(`burr_bar_y_${tag}_${vTag}_tenon`, yShoulderGeo, matWoodY);
            shoulder.position.set(
                0,
                sy * (L.unit + L.gap * 0.5 + yShoulderLen * 0.5),
                sz * (L.unit * 0.25 + L.gap * 0.5)
            );
            puzzleGroup.add(shoulder);
        }

        addEndCapAndPins(puzzleGroup, `cap_y_${tag}_top`, [0, L.halfL - L.capThick * 0.25, sz * L.unit * 0.5], 'y');
        addEndCapAndPins(puzzleGroup, `cap_y_${tag}_bot`, [0, -L.halfL + L.capThick * 0.25, sz * L.unit * 0.5], 'y', false);
    }
    yShaftGeo.dispose();
    yShoulderGeo.dispose();

    // 3. Z-Axis Lock Bar (Left / -X side, notched on +X inner face to interlock with Y-bars)
    const zNotchSpan = L.unit + L.gap * 0.5;
    const zLockPts = [
        [-L.unit + L.gap * 0.5, -L.halfL],
        [-L.gap * 0.5, -L.halfL],
        [-L.gap * 0.5, -zNotchSpan],
        [-L.unit * 0.5 - L.gap * 0.5, -zNotchSpan],
        [-L.unit * 0.5 - L.gap * 0.5, zNotchSpan],
        [-L.gap * 0.5, zNotchSpan],
        [-L.gap * 0.5, L.halfL],
        [-L.unit + L.gap * 0.5, L.halfL]
    ];
    const barZLockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(zLockPts, L.barW, 0.003 * S, extrudeOpts));
    const barZLock = markNamedPart(makeMesh('burr_bar_z_lock', barZLockGeo, matWoodZ));
    barZLock.rotation.x = Math.PI * 0.5;
    puzzleGroup.add(barZLock);
    barZLockGeo.dispose();

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'back';
        addEndCapAndPins(puzzleGroup, `cap_z_lock_${tag}`, [-L.unit * 0.5, 0, sz * (L.halfL - L.capThick * 0.25)], 'z');
    }

    // 4. Z-Axis Sliding Key Bar (Right / +X side, articulated prismatic_slide joint)
    const keyBarPivot = mountPivotAtLocal('key_bar_pivot', animGroup, [0, L.centerY, 0], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.maxKeySlide] },
        defaultOpenRatio: keySlideRatio
    });
    const keyBarOffset = makeOffsetGroup(keyBarPivot, 'key_bar_offset', { rot: [0, 0, 0], pos: [0, 0, L.keySlideOffset] });

    const barZKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW, L.barW, L.barLen, 0.0045 * S, 2, 2.5));
    const barZKey = markNamedPart(makeMesh('burr_bar_z_key', barZKeyGeo, matWoodZ));
    barZKey.position.set(L.unit * 0.5, 0, 0);
    keyBarOffset.add(barZKey);
    barZKeyGeo.dispose();

    // Brass alignment collar bands on the key bar
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW + 0.005 * S, L.barW + 0.005 * S, 0.014 * S, 0.0025 * S, 1, 2.5));
    for (const [bi, bz] of [[1, L.halfL * 0.72], [2, -L.halfL * 0.72]]) {
        const band = makeMesh(`key_bar_brass_collar_${bi}`, bandGeo, matBrass);
        band.position.set(L.unit * 0.5, 0, bz);
        keyBarOffset.add(band);
    }
    bandGeo.dispose();

    const keyFrontCap = addEndCapAndPins(keyBarOffset, 'cap_z_key_front', [L.unit * 0.5, 0, L.halfL - L.capThick * 0.25], 'z', false);
    addEndCapAndPins(keyBarOffset, 'cap_z_key_back', [L.unit * 0.5, 0, -L.halfL + L.capThick * 0.25], 'z', true);

    mountSurfaceDecal('key_front_seal_decal', keyFrontCap, matKeySealDecal, [L.barW * 0.70, L.barW * 0.70], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: keyBarOffset
    });

    // Brass pull ring on front of key piece
    const ringPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ringPts.push([
            L.unit * 0.5 + Math.cos(a) * L.rRing,
            Math.sin(a) * L.rRing - L.rRing * 0.55,
            L.halfL + L.capThick * 0.55 + Math.cos(a) * 0.002 * S
        ]);
    }
    const pullRingGeo = makeTaperedTube(ringPts, 0.0045 * S, 14, 6, { closed: true, profile: 'round' });
    keyBarOffset.add(markNamedPart(makeMesh('key_pull_ring', pullRingGeo, matBrass)));
    pullRingGeo.dispose();

    const ringBossGeo = makeLatheProfile([
        [0, 0], [0.010 * S, 0], [0.008 * S, 0.014 * S], [0, 0.016 * S]
    ], 10);
    const ringBoss = makeMesh('key_ring_boss', ringBossGeo, matBrass);
    ringBoss.rotation.x = Math.PI * 0.5;
    ringBoss.position.set(L.unit * 0.5, L.rRing * 0.42, L.halfL + L.capThick * 0.20);
    keyBarOffset.add(ringBoss);
    ringBossGeo.dispose();

    // 5. Internal Chamber Core Gem (hidden inside true central chamber, revealed as key slides)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [-L.unit * 0.25, L.centerY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(markNamedPart(makeMesh('burr_chamber_core_gem', coreGemGeo, matCore, false)));
    coreGemGeo.dispose();

    const coreHaloGeo = makeLatheProfile([
        [L.rCore * 1.10, -0.004 * S], [L.rCore * 1.32, -0.004 * S],
        [L.rCore * 1.32, 0.004 * S], [L.rCore * 1.10, 0.004 * S]
    ], 12);
    corePivot.add(makeMesh('burr_chamber_core_ring', coreHaloGeo, matBrass));
    coreHaloGeo.dispose();

    // 6. Optional Velvet-Lined Artisan Display Plinth & Cradle
    let standGroup = null;
    if (L.hasDisplayStand) {
        standGroup = new THREE.Group();
        standGroup.name = 'burr_display_stand_group';
        animGroup.add(standGroup);

        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standH, L.standD, 0.010 * S, 2, 2.5));
        const plinthMesh = markNamedPart(makeMesh('stand_wooden_plinth', plinthGeo, matStand));
        plinthMesh.position.set(0, L.footH + L.standH * 0.5, 0);
        standGroup.add(plinthMesh);
        plinthGeo.dispose();

        // Recessed top bezel frame & velvet inlay pad
        const trayFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            L.standW * 0.88, 0.018 * S, L.standD * 0.86,
            0.016 * S, 0.010 * S, 0.003 * S, { upAxis: '+y' }
        ));
        const trayFrame = makeMesh('stand_recessed_bezel', trayFrameGeo, matStand);
        trayFrame.position.set(0, L.standTopY + 0.006 * S, 0);
        standGroup.add(trayFrame);
        trayFrameGeo.dispose();

        const velvetGeo = makeRoundedBox(L.standW * 0.74, 0.010 * S, L.standD * 0.72, 0.003 * S, 1, 2.4);
        const velvetMesh = markNamedPart(makeMesh('stand_velvet_pad', velvetGeo, matVelvet));
        velvetMesh.position.set(0, L.standTopY + 0.005 * S, 0);
        standGroup.add(velvetMesh);
        velvetGeo.dispose();

        // 4 Brass corner feet grounded at y = 0
        const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rFoot * 0.85, 0], [L.rFoot, L.footH * 0.55],
            [L.rFoot * 0.76, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
        ], 12));
        for (const [fi, fx, fz] of [
            [1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]
        ]) {
            const foot = makeMesh(`stand_brass_foot_${fi}`, footGeo, matBrass);
            foot.position.set(fx * (L.standW * 0.40), 0, fz * (L.standD * 0.38));
            standGroup.add(foot);
        }
        footGeo.dispose();

        // Twin brass cradle brackets holding the bottom Y-arms securely on the velvet bed
        const cradleH = 0.036 * S;
        const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, cradleH, L.unit * 2.15, 0.003 * S, 1, 2.5));
        for (const [ci, cx] of [[1, -(L.halfW + 0.010 * S)], [2, (L.halfW + 0.010 * S)]]) {
            const cradle = makeMesh(`stand_cradle_rail_${ci}`, cradleGeo, matBrass);
            cradle.position.set(cx, L.standTopY + cradleH * 0.5 + 0.004 * S, 0);
            standGroup.add(cradle);
        }
        cradleGeo.dispose();

        // Front brass maker's plaque mounted cleanly on plinth +Z face
        const plaqueW = L.standW * 0.58;
        const plaqueH = L.standH * 0.64;
        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.008 * S, 0.0025 * S, 1, 2.5));
        const plaqueMesh = markNamedPart(makeMesh('stand_front_plaque', plaqueGeo, matBrass));
        mountOnBounds(plaqueMesh, plinthMesh, '+z', 0.003 * S, [0, 0, 0], standGroup);
        plaqueGeo.dispose();

        mountSurfaceDecal('stand_plaque_text_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.84], {
            face: '+z', surfaceOffset: 0.0045, parent: standGroup
        });

        for (const [ri, rx] of [[1, -plaqueW * 0.43], [2, plaqueW * 0.43]]) {
            const rivet = makeMesh(`stand_plaque_rivet_${ri}`, pinGeo, matBrass);
            rivet.position.set(rx, plaqueMesh.position.y, plaqueMesh.position.z + 0.0045 * S);
            standGroup.add(rivet);
        }
    }

    pinGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('key_pull_anchor', keyBarOffset, [L.unit * 0.5, 0, L.halfL + L.capThick + 0.012 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([puzzleGroup, keyBarPivot], { name: 'col_burr_puzzle', type: 'box', parentNode: animGroup, layer: 'pickup' });
    if (standGroup) {
        addAutoCollider(standGroup, { name: 'col_burr_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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