// Asset: arena_key_ring | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Style: vinyl_chibi
// Forged iron & brass gladiator arena key ring with fanned keys, crest medallion fob & skinned tassel.

export const meta = {
    id: 'arena_key_ring',
    name: 'Arena Key Ring',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'key_item', 'dungeon_unlock'],
    sceneTags: ['key', 'keyring', 'arena', 'gladiator', 'loot', 'pickup', 'dungeon', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        keyCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        ringRadius: { type: 'number', group: 'proportion', default: 0.115, min: 0.095, max: 0.145, step: 0.01 },
        hasCrestFob: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Champion Arena Ring',
            values: { rarity: 'epic', accentColor: '', keyCount: 4, ringRadius: 0.115, hasCrestFob: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Jailer Iron Ring',
            values: { rarity: 'common', accentColor: '', keyCount: 3, ringRadius: 0.095, hasCrestFob: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Colosseum Master Ring',
            values: { rarity: 'legendary', accentColor: '', keyCount: 5, ringRadius: 0.145, hasCrestFob: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Runic Night Ring',
            values: { rarity: 'epic', accentColor: '#00E5FF', keyCount: 4, ringRadius: 0.125, hasCrestFob: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Armory Steel Ring',
            values: { rarity: 'rare', accentColor: '#FF9E2C', keyCount: 5, ringRadius: 0.105, hasCrestFob: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['arena_iron_portcullis', 'gladiator_loot_chest', 'champion_laurel_trophy', 'arena_torch_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const keyCount = clampInt(options.keyCount, 3, 5, 4);
    const ringRadiusBase = clamp(options.ringRadius, 0.095, 0.145, 0.115);
    const hasCrestFob = options.hasCrestFob !== undefined ? Boolean(options.hasCrestFob) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, keyCount, ringRadius: ringRadiusBase, hasCrestFob, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        common: { iron: '#434A54', brass: '#B68F4C', steel: '#9AA6B2', leather: '#5A3A22', cloth: '#8B3A3A', gem: '#FF9E2C' },
        rare: { iron: '#3A4454', brass: '#C8A050', steel: '#BCC8D6', leather: '#4D3321', cloth: '#2F6FD6', gem: '#00E5FF' },
        epic: { iron: '#383E4A', brass: '#D4A24C', steel: '#C2CDD8', leather: '#5A3A22', cloth: '#C93B4B', gem: '#FF3B6B' },
        legendary: { iron: '#32363F', brass: '#E6B84C', steel: '#D4DDE6', leather: '#4A2B18', cloth: '#B8293D', gem: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const gemHex = resolveHex(accentColor, pal.gem);

    const ringTiltX = 0.44;
    const L = strictLayout({
        S,
        keyCount,
        hasCrestFob,
        rRing: ringRadiusBase * S,
        rRingTube: 0.0145 * S,
        rJump: 0.018 * S,
        rJumpTube: 0.0046 * S,
        ringTiltX,
        ringCenterY: ringRadiusBase * S * Math.sin(ringTiltX) + 0.026 * S,
        ringCenterZ: -0.048 * S,
        rMedallion: 0.048 * S,
        medallionThick: 0.018 * S,
        rGem: 0.017 * S,
        pickupCenterY: 0.09 * S
    });

    const weatherMode = roleProfile.weatheringPreset || 'subtle';

    const matIron = makeMat('mat_arena_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'metal', weathering: weatherMode
    });
    const matBrass = makeMat('mat_arena_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        microKind: 'metal', weathering: weatherMode
    });
    const matSteel = makeMat('mat_arena_steel', 'secondary_trim', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: weatherMode
    });
    const matLeather = makeMat('mat_arena_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.78, metalness: 0.03,
        microKind: 'leather', aoMode: 'warm', weathering: weatherMode
    });
    const matCloth = makeMat('mat_arena_tassel', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matBone = makeMat('mat_arena_tag_bone', 'stone_mineral', {
        color: '#E8DCC8', roughness: 0.88, metalness: 0.0,
        microKind: 'horn_bone', aoMode: 'warm'
    });
    const matGem = makeMat('mat_arena_core_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.35,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_arena_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#2B221D';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        // Crossed gladius blades
        ctx.save();
        ctx.translate(cx, cy);
        for (const sgn of [-1, 1]) {
            ctx.save();
            ctx.rotate(sgn * 0.65);
            ctx.fillStyle = '#D6E0EA';
            ctx.beginPath();
            ctx.moveTo(0, -rad * 0.56);
            ctx.lineTo(rad * 0.08, -rad * 0.32);
            ctx.lineTo(rad * 0.06, rad * 0.28);
            ctx.lineTo(-rad * 0.06, rad * 0.28);
            ctx.lineTo(-rad * 0.08, -rad * 0.32);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#D4A24C';
            ctx.fillRect(-rad * 0.16, rad * 0.24, rad * 0.32, rad * 0.07);
            ctx.fillRect(-rad * 0.04, rad * 0.31, rad * 0.08, rad * 0.16);
            ctx.restore();
        }
        ctx.restore();

        // Laurel dots around rim
        ctx.fillStyle = '#F2C96B';
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * rad * 0.72, cy + Math.sin(a) * rad * 0.72, w * 0.022, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARENA', cx, cy - rad * 0.02, w * 0.56);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.20 });

    const matTagDecal = makeCanvasDecal('mat_arena_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#E8DCC8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3A22';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#3B2516';
        ctx.font = 'bold 54px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GATE IV', w * 0.5, h * 0.40, w * 0.78);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillStyle = '#8B3A3A';
        ctx.fillText('CHAMPION', w * 0.5, h * 0.70, w * 0.78);
    }, { width: 256, height: 192, roughness: 0.82, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_arena_iron) matByName.mat_arena_iron.color.set(p.iron);
        if (matByName.mat_arena_brass) matByName.mat_arena_brass.color.set(p.brass);
        if (matByName.mat_arena_steel) matByName.mat_arena_steel.color.set(p.steel);
        if (matByName.mat_arena_leather) matByName.mat_arena_leather.color.set(p.leather);
        if (matByName.mat_arena_tassel) matByName.mat_arena_tassel.color.set(p.cloth);
        if (matByName.mat_arena_core_gem) {
            matByName.mat_arena_core_gem.color.set(g);
            setDayEmissive(matByName.mat_arena_core_gem, g, 0.35);
            setNightEmissive(matByName.mat_arena_core_gem, g, 1.45);
        }
    });

    const evalRingPoint = (theta, radOffset = 0) => {
        const r = L.rRing + radOffset;
        const lx = Math.sin(theta) * r;
        const lz = Math.cos(theta) * r;
        const y = L.ringCenterY - lz * Math.sin(L.ringTiltX);
        const z = L.ringCenterZ + lz * Math.cos(L.ringTiltX);
        return [lx, y, z];
    };

    const evalRingTangent = (theta) => {
        const tx = Math.cos(theta);
        const tz0 = -Math.sin(theta);
        return new THREE.Vector3(tx, -tz0 * Math.sin(L.ringTiltX), tz0 * Math.cos(L.ringTiltX)).normalize();
    };

    const evalRingOutward = (theta) => {
        const ox = Math.sin(theta);
        const oz0 = Math.cos(theta);
        return new THREE.Vector3(ox, -oz0 * Math.sin(L.ringTiltX), oz0 * Math.cos(L.ringTiltX)).normalize();
    };

    // ---- 1. Main Forged Iron Split-Ring & Brass Hardware ----
    const ringSegs = lodSeg(36, 20);
    const ringPts = [];
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        ringPts.push(evalRingPoint(a));
    }
    const mainRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, L.rRingTube, ringSegs, lodSeg(10, 6), { closed: true }));
    animGroup.add(markNamedPart(makeMesh('arena_main_ring', mainRingGeo, matIron)));
    mainRingGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRingTube * 0.92, -0.008 * S],
        [L.rRingTube * 1.24, -0.006 * S],
        [L.rRingTube * 1.24, 0.006 * S],
        [L.rRingTube * 0.92, 0.008 * S]
    ], lodSeg(12, 8)));
    const upVec = new THREE.Vector3(0, 1, 0);
    for (const [bi, theta] of [-2.35, -1.65, 1.65, 2.35].entries()) {
        const p = evalRingPoint(theta);
        const tang = evalRingTangent(theta);
        const band = makeMesh(`arena_ring_band_${bi + 1}`, bandGeo, matBrass);
        band.position.set(p[0], p[1], p[2]);
        band.quaternion.setFromUnitVectors(upVec, tang);
        animGroup.add(band);
    }
    bandGeo.dispose();

    // ---- 2. Rear Crown Locking Clasp & Core Energy Gem (core_pivot) ----
    const claspPos = evalRingPoint(Math.PI);
    const claspGroup = makeGroup('arena_crown_clasp_group');
    claspGroup.position.set(claspPos[0], claspPos[1], claspPos[2]);
    claspGroup.rotation.x = L.ringTiltX;
    animGroup.add(claspGroup);

    const claspBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.036 * S, 0.044 * S, 0.008 * S, 2, 2.4));
    claspGroup.add(markNamedPart(makeMesh('arena_ring_clasp', claspBodyGeo, matBrass)));
    claspBodyGeo.dispose();

    const claspBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.015 * S], [L.rGem * 1.32, 0.015 * S], [L.rGem * 1.18, 0.025 * S],
        [L.rGem * 0.88, 0.025 * S], [L.rGem * 0.80, 0.018 * S], [0, 0.018 * S]
    ], lodSeg(14, 8)));
    claspGroup.add(makeMesh('arena_clasp_gem_bezel', claspBezelGeo, matIron));
    claspBezelGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0052 * S, 6, 5);
    for (const [ri, rx] of [-0.021 * S, 0.021 * S].entries()) {
        const riv = makeMesh(`arena_clasp_rivet_${ri + 1}`, rivetGeo, matSteel);
        riv.position.set(rx, 0.016 * S, 0.012 * S);
        claspGroup.add(riv);
    }

    const coreWorldPos = [
        claspPos[0],
        claspPos[1] + 0.024 * S * Math.cos(L.ringTiltX),
        claspPos[2] + 0.024 * S * Math.sin(L.ringTiltX)
    ];
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, coreWorldPos, {
        role: 'energy_core',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });
    const gemRaw = new THREE.OctahedronGeometry(L.rGem, 0);
    gemRaw.scale(1.0, 0.72, 1.0);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRaw));
    corePivot.add(markNamedPart(makeMesh('arena_core_rune_gem', gemGeo, matGem)));
    gemGeo.dispose();

    // ---- 3. Rear Gladiator Leather Belt-Loop & Brass Buckle (Natural Grounded Prop-Stand) ----
    const strapPts = [
        [0, claspPos[1] - 0.004 * S, claspPos[2] - 0.012 * S],
        [0, claspPos[1] - 0.028 * S, claspPos[2] - 0.052 * S],
        [0, 0.044 * S, claspPos[2] - 0.078 * S],
        [0, 0.014 * S, claspPos[2] - 0.056 * S],
        [0, 0.012 * S, claspPos[2] - 0.008 * S]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.022 * S, lodSeg(16, 10), 6, {
        profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0]
    });
    animGroup.add(markNamedPart(makeMesh('arena_leather_belt_loop', strapGeo, matLeather)));
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.024 * S, -0.018 * S], [0.024 * S, -0.018 * S], [0.024 * S, 0.018 * S], [-0.024 * S, 0.018 * S]],
        0.009 * S, 0.0025 * S,
        { cornerRadius: 0.004 * S, holes: [[[-0.014 * S, -0.009 * S], [0.014 * S, -0.009 * S], [0.014 * S, 0.009 * S], [-0.014 * S, 0.009 * S]]] }
    ));
    const buckleMesh = makeMesh('arena_belt_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(0, claspPos[1] - 0.032 * S, claspPos[2] - 0.056 * S);
    buckleMesh.rotation.x = 0.72;
    animGroup.add(buckleMesh);
    buckleGeo.dispose();

    const pinGeo = makeRoundedBox(0.005 * S, 0.022 * S, 0.005 * S, 0.0015 * S, 1, 2.2);
    const bucklePin = makeMesh('arena_buckle_pin', pinGeo, matSteel);
    bucklePin.position.set(0, claspPos[1] - 0.030 * S, claspPos[2] - 0.058 * S);
    bucklePin.rotation.x = 0.72;
    animGroup.add(bucklePin);
    pinGeo.dispose();

    // ---- 4. Fanned Forged Arena Keys (3 to 5 Distinct Key Archetypes) ----
    const buildBowGeometry = (style, bowW, bowH, thick) => {
        if (style === 'crown') {
            const outer = [
                [0, -bowH * 0.48], [bowW * 0.44, -bowH * 0.28], [bowW * 0.52, bowH * 0.12],
                [bowW * 0.28, bowH * 0.48], [0, bowH * 0.36], [-bowW * 0.28, bowH * 0.48],
                [-bowW * 0.52, bowH * 0.12], [-bowW * 0.44, -bowH * 0.28]
            ];
            const hole = [
                [0, -bowH * 0.20], [bowW * 0.20, 0], [0, bowH * 0.18], [-bowW * 0.20, 0]
            ];
            return bakeConvexEdgeHighlight(makeBeveledExtrude(outer, thick, 0.0028 * S, { cornerRadius: 0.004 * S, holes: [hole] }));
        }
        if (style === 'octa') {
            const outer = [
                [bowW * 0.24, -bowH * 0.48], [bowW * 0.50, -bowH * 0.18], [bowW * 0.50, bowH * 0.22],
                [bowW * 0.24, bowH * 0.48], [-bowW * 0.24, bowH * 0.48], [-bowW * 0.50, bowH * 0.22],
                [-bowW * 0.50, -bowH * 0.18], [-bowW * 0.24, -bowH * 0.48]
            ];
            const hole = [
                [bowW * 0.18, -bowH * 0.18], [bowW * 0.18, bowH * 0.18],
                [-bowW * 0.18, bowH * 0.18], [-bowW * 0.18, -bowH * 0.18]
            ];
            return bakeConvexEdgeHighlight(makeBeveledExtrude(outer, thick, 0.0025 * S, { cornerRadius: 0.003 * S, holes: [hole] }));
        }
        // diamond / shield bow
        const outer = [
            [0, -bowH * 0.50], [bowW * 0.48, -bowH * 0.05], [bowW * 0.34, bowH * 0.46],
            [-bowW * 0.34, bowH * 0.46], [-bowW * 0.48, -bowH * 0.05]
        ];
        const hole = [
            [0, -bowH * 0.18], [bowW * 0.18, 0.04 * bowH], [0, bowH * 0.20], [-bowW * 0.18, 0.04 * bowH]
        ];
        return bakeConvexEdgeHighlight(makeBeveledExtrude(outer, thick, 0.0025 * S, { cornerRadius: 0.0035 * S, holes: [hole] }));
    };

    const buildBitGeometry = (style, bitLen, bitW, thick) => {
        if (style === 'crown') {
            const pts = [
                [0, 0], [bitW, 0], [bitW, bitLen * 0.26], [bitW * 0.55, bitLen * 0.26],
                [bitW * 0.55, bitLen * 0.44], [bitW * 0.92, bitLen * 0.44], [bitW * 0.92, bitLen * 0.68],
                [bitW * 0.48, bitLen * 0.68], [bitW * 0.48, bitLen * 0.84], [bitW, bitLen * 0.84],
                [bitW, bitLen], [0, bitLen]
            ];
            return bakeConvexEdgeHighlight(makeBeveledExtrude(pts, thick, 0.002 * S, { cornerRadius: 0.0015 * S }));
        }
        if (style === 'octa') {
            const pts = [
                [0, 0], [bitW * 0.95, 0], [bitW * 0.95, bitLen * 0.34], [bitW * 0.42, bitLen * 0.34],
                [bitW * 0.42, bitLen * 0.64], [bitW, bitLen * 0.64], [bitW, bitLen], [0, bitLen]
            ];
            return bakeConvexEdgeHighlight(makeBeveledExtrude(pts, thick, 0.002 * S, { cornerRadius: 0.0015 * S }));
        }
        const pts = [
            [0, 0], [bitW * 0.85, 0], [bitW * 0.85, bitLen * 0.28], [bitW * 0.50, bitLen * 0.28],
            [bitW * 0.50, bitLen * 0.52], [bitW * 0.96, bitLen * 0.52], [bitW * 0.96, bitLen], [0, bitLen]
        ];
        return bakeConvexEdgeHighlight(makeBeveledExtrude(pts, thick, 0.002 * S, { cornerRadius: 0.0015 * S }));
    };

    const KEY_SPECS = [
        { tag: 'champion', style: 'crown', len: 0.195, bowW: 0.044, bowH: 0.050, mat: matBrass, accent: matIron, bitSide: 1 },
        { tag: 'beastpit', style: 'octa', len: 0.170, bowW: 0.040, bowH: 0.044, mat: matIron, accent: matBrass, bitSide: -1 },
        { tag: 'armory', style: 'shield', len: 0.165, bowW: 0.038, bowH: 0.044, mat: matSteel, accent: matBrass, bitSide: 1 },
        { tag: 'dungeon', style: 'octa', len: 0.150, bowW: 0.036, bowH: 0.040, mat: matIron, accent: matSteel, bitSide: -1 },
        { tag: 'tribune', style: 'crown', len: 0.155, bowW: 0.038, bowH: 0.042, mat: matBrass, accent: matSteel, bitSide: 1 }
    ];

    const keyOrder = keyCount === 3 ? [1, 0, 2]
        : keyCount === 4 ? [3, 1, 0, 2]
            : [3, 1, 0, 2, 4];

    const maxSpread = keyCount === 3 ? 0.68 : keyCount === 4 ? 0.84 : 0.98;
    const jumpSegs = lodSeg(14, 10);

    for (let idx = 0; idx < keyOrder.length; idx++) {
        const spec = KEY_SPECS[keyOrder[idx]];
        const u = keyOrder.length > 1 ? (idx / (keyOrder.length - 1)) * 2 - 1 : 0;
        const theta = u * maxSpread;

        const pRing = evalRingPoint(theta);
        const outDir = evalRingOutward(theta);
        const tang = evalRingTangent(theta);

        // Brass jump-ring encircling the main ring
        const jumpPts = [];
        const jumpNormal = new THREE.Vector3().crossVectors(tang, outDir).normalize();
        const jCenter = new THREE.Vector3(pRing[0], pRing[1], pRing[2]).addScaledVector(outDir, L.rRingTube * 0.55);
        for (let k = 0; k < jumpSegs; k++) {
            const a = (k / jumpSegs) * Math.PI * 2;
            const pt = jCenter.clone()
                .addScaledVector(outDir, Math.cos(a) * L.rJump)
                .addScaledVector(jumpNormal, Math.sin(a) * L.rJump);
            jumpPts.push([pt.x, pt.y, pt.z]);
        }
        const jumpGeo = makeTaperedTube(jumpPts, L.rJumpTube, jumpSegs, 6, { closed: true });
        animGroup.add(makeMesh(`arena_key_jumpring_${spec.tag}`, jumpGeo, matBrass));
        jumpGeo.dispose();

        // Key assembly extending radially outward from jump-ring to rest cleanly on floor plane
        const keyOrigin = jCenter.clone().addScaledVector(outDir, L.rJump * 0.72);
        const totalLen = spec.len * S;
        const bowH = spec.bowH * S;
        const bowW = spec.bowW * S;
        const shaftLen = totalLen - bowH * 0.75;

        const keyGroup = makeGroup(`arena_key_${spec.tag}_group`);
        keyGroup.position.set(keyOrigin.x, keyOrigin.y, keyOrigin.z);

        // Compute pitch down so tip rests near y = 0.013 * S
        const tipTargetY = 0.013 * S + (idx % 2) * 0.005 * S;
        const dy = tipTargetY - keyOrigin.y;
        const pitchDown = Math.asin(Math.max(-0.55, Math.min(0.25, dy / totalLen)));
        const yaw = Math.atan2(outDir.x, outDir.z);
        const microRoll = (rand() - 0.5) * 0.12;
        keyGroup.rotation.order = 'YXZ';
        keyGroup.rotation.set(-pitchDown, yaw, microRoll);
        animGroup.add(keyGroup);

        // Sculpted beveled bow
        const bowGeo = buildBowGeometry(spec.style, bowW, bowH, 0.011 * S);
        const bowMesh = makeMesh(`arena_key_${spec.tag}_bow`, bowGeo, spec.mat);
        bowMesh.rotation.x = Math.PI * 0.5;
        bowMesh.position.set(0, 0, bowH * 0.42);
        keyGroup.add(markNamedPart(bowMesh));
        bowGeo.dispose();

        // Fluted barrel shaft + collars via closed watertight lathe
        const rShaft = 0.0068 * S;
        const shaftStartZ = bowH * 0.76;
        const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [rShaft * 1.65, 0],
            [rShaft * 1.78, 0.012 * S],
            [rShaft * 1.15, 0.018 * S],
            [rShaft * 1.05, shaftLen * 0.45],
            [rShaft * 1.48, shaftLen * 0.50],
            [rShaft * 1.48, shaftLen * 0.56],
            [rShaft * 0.96, shaftLen * 0.62],
            [rShaft * 0.92, shaftLen * 0.95],
            [rShaft * 1.18, shaftLen],
            [0, shaftLen + 0.004 * S]
        ], lodSeg(12, 8)));
        const shaftMesh = makeMesh(`arena_key_${spec.tag}_shaft`, shaftGeo, spec.mat);
        shaftMesh.rotation.x = Math.PI * 0.5;
        shaftMesh.position.set(0, 0, shaftStartZ);
        keyGroup.add(shaftMesh);
        shaftGeo.dispose();

        // Decorative collar band
        const collarGeo = makeLatheProfile([
            [rShaft * 1.02, 0], [rShaft * 1.65, 0.003 * S], [rShaft * 1.65, 0.012 * S], [rShaft * 1.02, 0.015 * S]
        ], 10);
        const collarMesh = makeMesh(`arena_key_${spec.tag}_collar`, collarGeo, spec.accent);
        collarMesh.rotation.x = Math.PI * 0.5;
        collarMesh.position.set(0, 0, shaftStartZ + 0.008 * S);
        keyGroup.add(collarMesh);
        collarGeo.dispose();

        // Multi-warded sculpted key bit
        const bitLen = 0.044 * S;
        const bitW = 0.032 * S;
        const bitGeo = buildBitGeometry(spec.style, bitLen, bitW, 0.0085 * S);
        const bitMesh = makeMesh(`arena_key_${spec.tag}_bit`, bitGeo, spec.mat);
        bitMesh.rotation.x = Math.PI * 0.5;
        if (spec.bitSide < 0) bitMesh.rotation.y = Math.PI;
        bitMesh.position.set(0, 0, shaftStartZ + shaftLen - bitLen - 0.008 * S);
        keyGroup.add(bitMesh);
        bitGeo.dispose();
    }

    // ---- 5. Optional Arena Crest Medallion Fob, Gate Tag & Skinned Crimson Tassel ----
    if (hasCrestFob) {
        // Right-flank Arena Champion Medallion Fob (hero asymmetry)
        const fobTheta = -2.02;
        const fobAnchor = evalRingPoint(fobTheta);
        const fobOut = evalRingOutward(fobTheta);
        const medCenter = [
            fobAnchor[0] + fobOut.x * (L.rMedallion + 0.034 * S),
            L.medallionThick * 0.5 + 0.004 * S,
            fobAnchor[2] + fobOut.z * (L.rMedallion + 0.034 * S)
        ];

        const fobStrapPts = [
            [fobAnchor[0], fobAnchor[1], fobAnchor[2]],
            [(fobAnchor[0] + medCenter[0]) * 0.5, (fobAnchor[1] + medCenter[1]) * 0.5 + 0.010 * S, (fobAnchor[2] + medCenter[2]) * 0.5],
            [medCenter[0] - fobOut.x * L.rMedallion * 0.85, medCenter[1] + 0.002 * S, medCenter[2] - fobOut.z * L.rMedallion * 0.85]
        ];
        const fobStrapGeo = makeTaperedTube(fobStrapPts, 0.011 * S, 10, 6, { profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0] });
        animGroup.add(makeMesh('arena_fob_leather_strap', fobStrapGeo, matLeather));
        fobStrapGeo.dispose();

        const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -L.medallionThick * 0.5],
            [L.rMedallion * 0.90, -L.medallionThick * 0.5],
            [L.rMedallion, -L.medallionThick * 0.25],
            [L.rMedallion, L.medallionThick * 0.28],
            [L.rMedallion * 0.86, L.medallionThick * 0.5],
            [0, L.medallionThick * 0.5]
        ], lodSeg(22, 14)));
        const medMesh = makeMesh('arena_crest_medallion', medGeo, matBrass);
        medMesh.position.set(medCenter[0], medCenter[1], medCenter[2]);
        animGroup.add(markNamedPart(medMesh));
        medGeo.dispose();

        const bezelRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rMedallion * 0.80, L.medallionThick * 0.35],
            [L.rMedallion * 0.96, L.medallionThick * 0.35],
            [L.rMedallion * 0.94, L.medallionThick * 0.62],
            [L.rMedallion * 0.82, L.medallionThick * 0.62]
        ], lodSeg(22, 14)));
        const bezelRim = makeMesh('arena_medallion_bezel', bezelRimGeo, matIron);
        bezelRim.position.set(medCenter[0], medCenter[1], medCenter[2]);
        animGroup.add(bezelRim);
        bezelRimGeo.dispose();

        // Crisp 512px circular Arena Crest Decal on medallion top
        const decalDiam = L.rMedallion * 1.54;
        mountSurfaceDecal('arena_crest_decal', medMesh, matCrestDecal, [decalDiam, decalDiam], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });

        // Skinned crimson banner tassel trailing from medallion outer edge
        const tasselStart = [
            medCenter[0] + fobOut.x * (L.rMedallion * 0.94),
            medCenter[1],
            medCenter[2] + fobOut.z * (L.rMedallion * 0.94)
        ];
        const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.009 * S, 0], [0.011 * S, 0.018 * S], [0.008 * S, 0.022 * S], [0, 0.022 * S]
        ], 10));
        const ferruleMesh = makeMesh('arena_tassel_ferrule', ferruleGeo, matBrass);
        ferruleMesh.position.set(tasselStart[0], tasselStart[1], tasselStart[2]);
        const horizDir = new THREE.Vector3(fobOut.x, 0, fobOut.z).normalize();
        ferruleMesh.quaternion.setFromUnitVectors(upVec, horizDir);
        animGroup.add(ferruleMesh);
        ferruleGeo.dispose();

        const tasselPivot = mountPivotAtLocal('tassel_pivot', animGroup, tasselStart, {
            role: 'tassel_chain',
            axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-20, 20] }
        });
        const sidePerp = new THREE.Vector3(-horizDir.z, 0, horizDir.x);
        const tPts = [
            [horizDir.x * 0.016 * S, 0, horizDir.z * 0.016 * S],
            [horizDir.x * 0.048 * S + sidePerp.x * 0.008 * S, -0.002 * S, horizDir.z * 0.048 * S + sidePerp.z * 0.008 * S],
            [horizDir.x * 0.084 * S + sidePerp.x * 0.020 * S, -0.003 * S, horizDir.z * 0.084 * S + sidePerp.z * 0.020 * S],
            [horizDir.x * 0.116 * S + sidePerp.x * 0.014 * S, -0.004 * S, horizDir.z * 0.116 * S + sidePerp.z * 0.014 * S]
        ];
        makeSkinnedTube('arena_crimson_tassel', tPts, [0.008 * S, 0.013 * S, 0.016 * S, 0.007 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true,
            tubularSeg: lodSeg(14, 10), radialSeg: lodSeg(8, 6)
        });

        // Left-flank carved bone Arena Gate Tag
        const tagTheta = 1.98;
        const tagAnchor = evalRingPoint(tagTheta);
        const tagOut = evalRingOutward(tagTheta);
        const tagCenter = [
            tagAnchor[0] + tagOut.x * 0.068 * S,
            0.010 * S,
            tagAnchor[2] + tagOut.z * 0.068 * S
        ];

        const cordPts = [
            [tagAnchor[0], tagAnchor[1], tagAnchor[2]],
            [(tagAnchor[0] + tagCenter[0]) * 0.5, (tagAnchor[1] + tagCenter[1]) * 0.5 + 0.008 * S, (tagAnchor[2] + tagCenter[2]) * 0.5],
            [tagCenter[0] - tagOut.x * 0.026 * S, tagCenter[1] + 0.002 * S, tagCenter[2] - tagOut.z * 0.026 * S]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0045 * S, 8, 6);
        animGroup.add(makeMesh('arena_tag_cord', cordGeo, matLeather));
        cordGeo.dispose();

        const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.012 * S, 0.048 * S, 0.004 * S, 2, 2.3));
        const tagMesh = makeMesh('arena_gate_bone_tag', tagGeo, matBone);
        tagMesh.position.set(tagCenter[0], tagCenter[1], tagCenter[2]);
        tagMesh.rotation.y = Math.atan2(tagOut.x, tagOut.z) + 0.22;
        animGroup.add(markNamedPart(tagMesh));
        tagGeo.dispose();

        mountSurfaceDecal('arena_gate_tag_decal', tagMesh, matTagDecal, [0.056 * S, 0.038 * S], {
            face: '+y', shape: 'rect', surfaceOffset: 0.0045
        });

        const tagRiv = makeMesh('arena_tag_grommet', rivetGeo, matBrass);
        tagRiv.position.set(tagCenter[0] - tagOut.x * 0.024 * S, tagCenter[1] + 0.005 * S, tagCenter[2] - tagOut.z * 0.024 * S);
        animGroup.add(tagRiv);
    }
    rivetGeo.dispose();

    // ---- 6. Sockets & Analytical Physics Collider ----
    addSocket('pickup_center', animGroup, [0, L.pickupCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_arena_key_ring_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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