// Asset: cattail | Pack: swamp_marsh | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Style: vinyl_chibi
// Wetland cattail reed cluster on a miniature marsh plinth with arching blades, velvety spikes, water pool, and optional lotus & fireflies.

export const meta = {
    id: 'cattail',
    name: 'Wetland Cattail',
    pack: 'swamp_marsh',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_scatter', 'wetland_flora', 'night_glow'],
    sceneTags: ['cattail', 'reed', 'marsh', 'swamp', 'wetland', 'plant', 'flora', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'summer_marsh', options: ['summer_marsh', 'autumn_reed', 'twilight_bog'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stalkCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        stalkHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.75, max: 1.35, step: 0.1 },
        hasLilyAndFireflies: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Summer Marsh Cluster',
            values: { season: 'summer_marsh', accentColor: '', stalkCount: 5, stalkHeight: 1.05, hasLilyAndFireflies: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Reed Tuft',
            values: { season: 'summer_marsh', accentColor: '', stalkCount: 3, stalkHeight: 0.75, hasLilyAndFireflies: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Lush Autumn Stand',
            values: { season: 'autumn_reed', accentColor: '', stalkCount: 7, stalkHeight: 1.35, hasLilyAndFireflies: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Firefly Twilight Bog',
            values: { season: 'twilight_bog', accentColor: '#7CFF6B', stalkCount: 6, stalkHeight: 1.15, hasLilyAndFireflies: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Tall Dry Reeds',
            values: { season: 'autumn_reed', accentColor: '#FF9E2C', stalkCount: 4, stalkHeight: 1.25, hasLilyAndFireflies: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['marsh_lily_pad', 'swamp_cypress_tree', 'mossy_stepping_stones', 'wooden_marsh_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeBeveledExtrude, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['summer_marsh', 'autumn_reed', 'twilight_bog'], 'summer_marsh');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stalkCount = clampInt(options.stalkCount, 3, 7, 5);
    const stalkHeight = clamp(options.stalkHeight, 0.75, 1.35, 1.05);
    const hasLilyAndFireflies = options.hasLilyAndFireflies !== undefined ? Boolean(options.hasLilyAndFireflies) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ season, accentColor, stalkCount, stalkHeight, hasLilyAndFireflies, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway: season, season
    });

    const PALETTES = {
        summer_marsh: {
            mud: '#6E5038', moss: '#4E8C3E', stone: '#78828A', wood: '#7D5836',
            stalk: '#4E9442', leaf: '#62AD4A', head: '#5E341C', fluff: '#EFE4CC',
            water: '#4FA8B8', pad: '#2E7D46', blossom: '#F59BB2', glow: '#D8FF6B'
        },
        autumn_reed: {
            mud: '#644832', moss: '#6E7A38', stone: '#7D7A74', wood: '#6E4A2C',
            stalk: '#8C8B3E', leaf: '#B39B46', head: '#4E2A16', fluff: '#F2E8D5',
            water: '#4A8C96', pad: '#4D7838', blossom: '#F6C270', glow: '#FFAE42'
        },
        twilight_bog: {
            mud: '#4D403A', moss: '#366E54', stone: '#5F6A78', wood: '#594234',
            stalk: '#387A5C', leaf: '#458F6E', head: '#4A2B24', fluff: '#DCE6DF',
            water: '#347A96', pad: '#26614A', blossom: '#C79BFF', glow: '#7CFF6B'
        }
    };
    const pal = PALETTES[season] || PALETTES.summer_marsh;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        stalkCount,
        hasLilyAndFireflies,
        rPlinth: 0.44 * S,
        plinthH: 0.11 * S,
        rWater: 0.25 * S,
        waterCenterX: 0.11 * S,
        waterCenterZ: 0.12 * S,
        bankCenterX: -0.07 * S,
        bankCenterZ: -0.06 * S,
        baseStalkH: stalkHeight * S,
        rStalkBase: 0.017 * S,
        rHeadBase: 0.036 * S,
        headLenBase: 0.21 * S,
        rPad: 0.115 * S
    });

    const matMud = makeMat('mat_cattail_mud', 'stone_mineral', {
        color: pal.mud, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_cattail_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, microKind: 'cloth'
    });
    const matStone = makeMat('mat_cattail_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.72, metalness: 0.04, microKind: 'stone'
    });
    const matWood = makeMat('mat_cattail_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'bark'
    });
    const matStalk = makeMat('mat_cattail_stalk', 'primary_surface', {
        color: pal.stalk, roughness: 0.56, metalness: 0.03
    });
    const matLeaf = makeMat('mat_cattail_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.48, metalness: 0.03
    });
    const matHead = makeMat('mat_cattail_head', 'secondary_trim', {
        color: pal.head, roughness: 0.84, metalness: 0.02, microKind: 'cork'
    });
    const matFluff = makeMat('mat_cattail_fluff', 'secondary_trim', {
        color: pal.fluff, roughness: 0.88, metalness: 0.01
    });
    const matWater = makeMat('mat_cattail_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.80, depthWrite: false
    });
    const matPad = makeMat('mat_cattail_lilypad', 'primary_surface', {
        color: pal.pad, roughness: 0.34, metalness: 0.04
    });
    const matBlossom = makeMat('mat_cattail_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.26, metalness: 0.03
    });
    const matGlow = makeMat('mat_cattail_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.summer_marsh;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cattail_mud) matByName.mat_cattail_mud.color.set(p.mud);
        if (matByName.mat_cattail_moss) matByName.mat_cattail_moss.color.set(p.moss);
        if (matByName.mat_cattail_stone) matByName.mat_cattail_stone.color.set(p.stone);
        if (matByName.mat_cattail_wood) matByName.mat_cattail_wood.color.set(p.wood);
        if (matByName.mat_cattail_stalk) matByName.mat_cattail_stalk.color.set(p.stalk);
        if (matByName.mat_cattail_leaf) matByName.mat_cattail_leaf.color.set(p.leaf);
        if (matByName.mat_cattail_head) matByName.mat_cattail_head.color.set(p.head);
        if (matByName.mat_cattail_fluff) matByName.mat_cattail_fluff.color.set(p.fluff);
        if (matByName.mat_cattail_water) matByName.mat_cattail_water.color.set(p.water);
        if (matByName.mat_cattail_lilypad) matByName.mat_cattail_lilypad.color.set(p.pad);
        if (matByName.mat_cattail_blossom) matByName.mat_cattail_blossom.color.set(p.blossom);
        if (matByName.mat_cattail_glow) {
            matByName.mat_cattail_glow.color.set(g);
            setDayEmissive(matByName.mat_cattail_glow, g, 0.20);
            setNightEmissive(matByName.mat_cattail_glow, g, 1.55);
        }
    });

    // 1. Primary Diorama Plinth, Moss Bank & Water Pool
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.90, 0],
        [L.rPlinth * 0.99, L.plinthH * 0.22],
        [L.rPlinth, L.plinthH * 0.62],
        [L.rPlinth * 0.94, L.plinthH * 0.92],
        [L.rPlinth * 0.84, L.plinthH],
        [0, L.plinthH]
    ], 22, [1.04, 1.0, 0.96]);
    const plinthMesh = markNamedPart(makeMesh('marsh_plinth_base', plinthGeo, matMud));
    animGroup.add(plinthMesh);

    const moss1 = markNamedPart(makeMesh('marsh_moss_mound_main', makeSmoothBlob(0.24 * S, {
        wSeg: 12, hSeg: 8, amp: 0.10, scaleX: 1.22, scaleY: 0.44, scaleZ: 1.12, seed: 11
    }), matMoss));
    moss1.position.set(L.bankCenterX, L.plinthH + 0.025 * S, L.bankCenterZ);
    animGroup.add(moss1);

    const moss2 = makeMesh('marsh_moss_mound_side', makeSmoothBlob(0.16 * S, {
        wSeg: 10, hSeg: 7, amp: 0.11, scaleX: 1.18, scaleY: 0.42, scaleZ: 1.05, seed: 23
    }), matMoss);
    moss2.position.set(-0.20 * S, L.plinthH + 0.015 * S, 0.08 * S);
    animGroup.add(moss2);

    const waterThick = 0.016 * S;
    const waterGeo = makeLatheProfile([
        [0, 0],
        [L.rWater * 0.92, 0],
        [L.rWater, waterThick * 0.48],
        [L.rWater * 0.93, waterThick],
        [0, waterThick]
    ], 20, [1.06, 1.0, 0.94]);
    const waterMesh = markNamedPart(makeMesh('marsh_water_pool', waterGeo, matWater, false));
    waterMesh.position.set(L.waterCenterX, L.plinthH + 0.002 * S, L.waterCenterZ);
    animGroup.add(waterMesh);

    const rippleDecalMat = makeCanvasDecal('mat_cattail_water_ripples', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        for (const [rad, alpha, lw] of [[w * 0.40, 0.34, 4], [w * 0.28, 0.45, 3.5], [w * 0.16, 0.55, 3]]) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rad, 0.25, Math.PI * 1.85);
            ctx2d.strokeStyle = `rgba(235, 252, 255, ${alpha})`;
            ctx2d.lineWidth = lw;
            ctx2d.lineCap = 'round';
            ctx2d.stroke();
        }
    }, { width: 256, height: 256, transparent: true, clipCircle: true, roughness: 0.14, metalness: 0.08 });
    mountSurfaceDecal('marsh_water_ripple_decal', waterMesh, rippleDecalMat, [L.rWater * 1.48, L.rWater * 1.48], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const pebbleSpecs = [
        [-0.24 * S, -0.18 * S, 0.068 * S, 1.25, 0.58, 0.95, 0.4, 31],
        [-0.14 * S, 0.24 * S, 0.056 * S, 1.15, 0.54, 1.05, -0.6, 47],
        [0.14 * S, -0.22 * S, 0.062 * S, 1.30, 0.56, 0.88, 1.1, 61]
    ];
    for (const [pi, [px, pz, pr, sx, sy, sz, ry, pSeed]] of pebbleSpecs.entries()) {
        const pebble = makeMesh(`marsh_pebble_${pi + 1}`, makeSmoothBlob(pr, {
            wSeg: 8, hSeg: 6, amp: 0.08, scaleX: sx, scaleY: sy, scaleZ: sz, seed: pSeed
        }), matStone);
        pebble.position.set(px, L.plinthH + pr * sy * 0.42, pz);
        pebble.rotation.y = ry;
        animGroup.add(pebble);
    }

    // 2. Hero Cattail Stalks, Basal Sheaths, Velvety Cigar Heads & Pollen Tips
    const stalkGroup = makeGroup('cattail_stalk_cluster');
    animGroup.add(stalkGroup);

    const upVec = new THREE.Vector3(0, 1, 0);
    const stalkTipPositions = [];

    for (let i = 0; i < L.stalkCount; i++) {
        const isHero = i === 0;
        const frac = L.stalkCount > 1 ? i / (L.stalkCount - 1) : 0;
        const ang = isHero ? -0.45 : (i * 2.39996 + 0.35);
        const dist = isHero ? 0.03 * S : (0.085 + 0.115 * Math.sqrt(frac)) * S;
        const bx = L.bankCenterX + Math.cos(ang) * dist;
        const bz = L.bankCenterZ + Math.sin(ang) * dist;
        const hRatio = isHero ? 1.04 : (0.72 + 0.28 * ((i * 37 % 10) / 10));
        const hTotal = L.baseStalkH * hRatio;
        const leanMag = (isHero ? 0.065 : (0.095 + 0.09 * rand())) * S;
        const leanX = Math.cos(ang) * leanMag;
        const leanZ = Math.sin(ang) * leanMag;
        const y0 = L.plinthH - 0.025 * S;

        const pts = [
            [bx, y0, bz],
            [bx + leanX * 0.16, y0 + hTotal * 0.28, bz + leanZ * 0.16],
            [bx + leanX * 0.44, y0 + hTotal * 0.56, bz + leanZ * 0.44],
            [bx + leanX * 0.78, y0 + hTotal * 0.80, bz + leanZ * 0.78],
            [bx + leanX, y0 + hTotal, bz + leanZ]
        ];
        const rBase = L.rStalkBase * (isHero ? 1.12 : (0.86 + 0.18 * (1 - frac)));
        const stalkGeo = makeTaperedTube(pts, [rBase, rBase * 0.88, rBase * 0.74, rBase * 0.58, rBase * 0.36], 12, 7);
        const stalkMesh = makeMesh(`cattail_stalk_${i + 1}`, stalkGeo, matStalk);
        if (isHero) markNamedPart(stalkMesh);
        stalkGroup.add(stalkMesh);

        const sheathH = (0.12 + 0.04 * (1 - frac)) * S;
        const sheathGeo = makeLatheProfile([
            [0, 0],
            [rBase * 1.95, 0],
            [rBase * 1.72, sheathH * 0.45],
            [rBase * 1.28, sheathH * 0.86],
            [rBase * 1.05, sheathH],
            [0, sheathH]
        ], 10);
        const sheathMesh = makeMesh(`cattail_sheath_${i + 1}`, sheathGeo, matLeaf);
        sheathMesh.position.set(bx, L.plinthH - 0.012 * S, bz);
        stalkGroup.add(sheathMesh);

        const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p[0], p[1], p[2])));
        const headT = 0.78;
        const headPos = curve.getPoint(headT);
        const headTan = curve.getTangent(headT).normalize();
        const headLen = L.headLenBase * (isHero ? 1.12 : (0.82 + 0.22 * ((i * 53 % 10) / 10)));
        const rHead = L.rHeadBase * (isHero ? 1.10 : (0.86 + 0.16 * (1 - frac)));

        const headGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -headLen * 0.5],
            [rHead * 0.68, -headLen * 0.47],
            [rHead * 0.96, -headLen * 0.34],
            [rHead * 1.02, 0],
            [rHead * 0.94, headLen * 0.34],
            [rHead * 0.64, headLen * 0.47],
            [0, headLen * 0.5]
        ], 14));
        const headMesh = makeMesh(`cattail_head_${i + 1}`, headGeo, matHead);
        headMesh.position.copy(headPos);
        headMesh.quaternion.setFromUnitVectors(upVec, headTan);
        if (isHero) markNamedPart(headMesh);
        stalkGroup.add(headMesh);

        const tipLen = 0.095 * S * (isHero ? 1.1 : 0.92);
        const rTip = rBase * 0.72;
        const tipGeo = makeLatheProfile([
            [0, 0],
            [rTip * 1.25, 0],
            [rTip * 1.05, tipLen * 0.35],
            [rTip * 0.65, tipLen * 0.78],
            [rTip * 0.25, tipLen * 0.96],
            [0, tipLen]
        ], 8);
        const tipPos = headPos.clone().addScaledVector(headTan, headLen * 0.46);
        const tipMesh = makeMesh(`cattail_pollen_tip_${i + 1}`, tipGeo, matFluff);
        tipMesh.position.copy(tipPos);
        tipMesh.quaternion.setFromUnitVectors(upVec, headTan);
        stalkGroup.add(tipMesh);

        stalkTipPositions.push(tipPos.clone().addScaledVector(headTan, tipLen * 0.9));

        if (i === 0 || (L.stalkCount >= 5 && i === 2)) {
            const fluffGeo = makeSmoothBlob(rHead * 0.72, {
                wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.05, seed: 73 + i * 17
            });
            const fluffMesh = makeMesh(`cattail_seed_fluff_${i + 1}`, fluffGeo, matFluff);
            const sideDir = new THREE.Vector3(-headTan.z, 0, headTan.x).normalize();
            fluffMesh.position.copy(headPos)
                .addScaledVector(headTan, headLen * 0.24)
                .addScaledVector(sideDir, rHead * 0.68);
            stalkGroup.add(fluffMesh);
        }
    }

    // 3. Arching Sword-Leaf Reed Blades
    const leafCount = Math.max(7, L.stalkCount * 2 + 1);
    for (let li = 0; li < leafCount; li++) {
        const theta = (li / leafCount) * Math.PI * 2 + (rand() - 0.5) * 0.24;
        const rStart = (0.04 + 0.14 * rand()) * S;
        const lx0 = L.bankCenterX + Math.cos(theta) * rStart;
        const lz0 = L.bankCenterZ + Math.sin(theta) * rStart;
        const leafH = L.baseStalkH * (0.48 + 0.44 * ((li * 29 % 10) / 10));
        const reach = (0.16 + 0.20 * ((li * 41 % 10) / 10)) * S;
        const dx = Math.cos(theta), dz = Math.sin(theta);
        const y0 = L.plinthH - 0.02 * S;

        const leafPts = [
            [lx0, y0, lz0],
            [lx0 + dx * reach * 0.20, y0 + leafH * 0.36, lz0 + dz * reach * 0.20],
            [lx0 + dx * reach * 0.56, y0 + leafH * 0.72, lz0 + dz * reach * 0.56],
            [lx0 + dx * reach * 0.88, y0 + leafH * 0.92, lz0 + dz * reach * 0.88],
            [lx0 + dx * reach * 1.12, y0 + leafH * 0.84, lz0 + dz * reach * 1.12]
        ];
        const wBase = (0.026 + 0.008 * rand()) * S;
        const leafGeo = makeTaperedTube(leafPts, [wBase * 0.85, wBase, wBase * 0.84, wBase * 0.48, 0.003 * S], 10, 6, {
            profile: 'ribbon', aspect: 0.22, normalHint: [dx, 0.15, dz]
        });
        const leafMesh = makeMesh(`cattail_leaf_${li + 1}`, leafGeo, li % 3 === 0 ? matStalk : matLeaf);
        if (li === 0) markNamedPart(leafMesh);
        stalkGroup.add(leafMesh);
    }

    // 4. Optional Structural Accents: Vinyl Lily Pad, Lotus Blossom, Driftwood & Fireflies
    if (L.hasLilyAndFireflies) {
        const padPts = [];
        const padSegs = 16;
        const notchHalf = 0.24;
        for (let k = 0; k <= padSegs; k++) {
            const a = notchHalf + (k / padSegs) * (Math.PI * 2 - notchHalf * 2);
            padPts.push([Math.cos(a) * L.rPad, Math.sin(a) * L.rPad]);
        }
        padPts.push([0, 0]);
        const padGeo = makeBeveledExtrude(padPts, 0.014 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 2 });
        const padMesh = markNamedPart(makeMesh('marsh_lily_pad', padGeo, matPad));
        const padX = L.waterCenterX + 0.03 * S;
        const padZ = L.waterCenterZ + 0.02 * S;
        const padY = L.plinthH + waterThick + 0.004 * S;
        padMesh.position.set(padX, padY, padZ);
        padMesh.rotation.y = 0.65;
        animGroup.add(padMesh);

        const lotusX = padX - 0.022 * S;
        const lotusZ = padZ - 0.015 * S;
        const lotusY = padY + 0.016 * S;
        const petalGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.72, scaleY: 0.55, scaleZ: 1.35, seed: 89 });
        for (let p = 0; p < 5; p++) {
            const pa = (p / 5) * Math.PI * 2 + 0.2;
            const petal = makeMesh(`marsh_lotus_petal_${p + 1}`, petalGeo, matBlossom);
            petal.position.set(lotusX + Math.sin(pa) * 0.022 * S, lotusY + 0.006 * S, lotusZ + Math.cos(pa) * 0.022 * S);
            petal.rotation.set(-0.35, pa, 0);
            animGroup.add(petal);
        }
        petalGeo.dispose();

        const lotusCore = markNamedPart(makeMesh('marsh_lotus_core', makeSmoothBlob(0.018 * S, {
            wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0, seed: 97
        }), matGlow, false));
        lotusCore.position.set(lotusX, lotusY + 0.012 * S, lotusZ);
        animGroup.add(lotusCore);

        const driftPts = [
            [-0.28 * S, L.plinthH + 0.01 * S, 0.14 * S],
            [-0.20 * S, L.plinthH + 0.045 * S, 0.20 * S],
            [-0.09 * S, L.plinthH + 0.032 * S, 0.24 * S],
            [0.01 * S, L.plinthH + 0.012 * S, 0.22 * S]
        ];
        const driftGeo = makeTaperedTube(driftPts, [0.026 * S, 0.024 * S, 0.019 * S, 0.012 * S], 8, 7);
        const driftMesh = markNamedPart(makeMesh('marsh_driftwood_log', driftGeo, matWood));
        animGroup.add(driftMesh);

        const fireflyGeo = makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 1.12, scaleZ: 1.0, seed: 103 });
        const tip0 = stalkTipPositions[0] || new THREE.Vector3(0, L.baseStalkH, 0);
        const tip1 = stalkTipPositions[Math.min(1, stalkTipPositions.length - 1)] || new THREE.Vector3(0.15 * S, L.baseStalkH * 0.8, 0.1 * S);
        const ffCoords = [
            [tip0.x + 0.11 * S, tip0.y - 0.12 * S, tip0.z + 0.10 * S],
            [tip1.x - 0.12 * S, tip1.y - 0.08 * S, tip1.z + 0.12 * S]
        ];
        for (const [fi, [fx, fy, fz]] of ffCoords.entries()) {
            const ff = makeMesh(`marsh_firefly_orb_${fi + 1}`, fireflyGeo, matGlow, false);
            ff.position.set(fx, fy, fz);
            ff.userData.allowFloat = true;
            animGroup.add(ff);
        }
        fireflyGeo.dispose();
    }

    // 5. Standard Sockets & Analytical Colliders
    addSocket('tile_center', animGroup, [0, L.plinthH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, 0, L.rPlinth], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(plinthMesh, { name: 'col_marsh_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(stalkGroup, { name: 'col_cattail_reeds', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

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