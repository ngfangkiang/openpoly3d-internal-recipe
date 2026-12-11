// Asset: arena_reed_clump | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi arena marsh reed clump with curved stalks, velvety cattails, arching blades, asymmetric rune stone & night spore bulbs.
// Rig: static_diorama | Pivot: bottom-center | Front: +Z

export const meta = {
    id: 'arena_reed_clump',
    name: 'Arena Reed Clump',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'biome_scatter', 'night_spores'],
    sceneTags: ['reed', 'clump', 'arena', 'marsh', 'foliage', 'scatter', 'cattail', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'verdant_marsh', options: ['verdant_marsh', 'autumn_gold', 'twilight_bog'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        reedHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.80, max: 1.50, step: 0.10 },
        clumpSpread: { type: 'number', group: 'proportion', default: 0.42, min: 0.30, max: 0.56, step: 0.04 },
        hasArenaStonesAndCattails: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Verdant Arena Reeds',
            values: { season: 'verdant_marsh', accentColor: '', reedHeight: 1.15, clumpSpread: 0.42, hasArenaStonesAndCattails: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Marsh Tuft',
            values: { season: 'verdant_marsh', accentColor: '', reedHeight: 0.80, clumpSpread: 0.30, hasArenaStonesAndCattails: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Autumn Thicket',
            values: { season: 'autumn_gold', accentColor: '', reedHeight: 1.50, clumpSpread: 0.56, hasArenaStonesAndCattails: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Twilight Spore Clump',
            values: { season: 'twilight_bog', accentColor: '#00E5FF', reedHeight: 1.20, clumpSpread: 0.44, hasArenaStonesAndCattails: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Tall Golden Blades',
            values: { season: 'autumn_gold', accentColor: '#FF9E2C', reedHeight: 1.35, clumpSpread: 0.50, hasArenaStonesAndCattails: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arena_mossy_boulder_cluster', 'marsh_stepping_stones', 'arena_torch_brazier', 'swamp_lily_pad_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile,
        makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['verdant_marsh', 'autumn_gold', 'twilight_bog'], 'verdant_marsh');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const reedHeight = clamp(options.reedHeight, 0.80, 1.50, 1.15);
    const clumpSpread = clamp(options.clumpSpread, 0.30, 0.56, 0.42);
    const hasArenaStonesAndCattails = options.hasArenaStonesAndCattails !== undefined ? Boolean(options.hasArenaStonesAndCattails) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({
        season,
        accentColor,
        reedHeight,
        clumpSpread,
        hasArenaStonesAndCattails,
        nightMode,
        scale: S
    });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        season
    });

    const PALETTES = {
        verdant_marsh: {
            stalk: '#4E9A46',
            blade: '#68B852',
            moss: '#56A846',
            pad: '#3B8C5A',
            cattail: '#6E4726',
            mud: '#5A4332',
            stone: '#7A828E',
            brass: '#D4A24C',
            glow: '#FFBE42'
        },
        autumn_gold: {
            stalk: '#A88E3C',
            blade: '#C99E44',
            moss: '#7E8E3E',
            pad: '#6B7E3A',
            cattail: '#5C3820',
            mud: '#5E442F',
            stone: '#847E78',
            brass: '#D4A24C',
            glow: '#FF9E2C'
        },
        twilight_bog: {
            stalk: '#356E68',
            blade: '#448B7E',
            moss: '#3A7462',
            pad: '#2D605A',
            cattail: '#523A46',
            mud: '#3F3A44',
            stone: '#646C7A',
            brass: '#B89B5E',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.verdant_marsh;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        reedH: reedHeight * S,
        spread: clumpSpread * S,
        rMound: clumpSpread * 1.18 * S,
        moundH: 0.16 * S,
        moundRx: clumpSpread * 1.28 * S,
        moundRz: clumpSpread * 1.16 * S,
        rStalkBase: 0.024 * S,
        rStalkTip: 0.008 * S,
        rCattail: 0.038 * S,
        cattailLen: 0.22 * S,
        bladeW: 0.046 * S,
        stoneW: 0.28 * S,
        stoneH: 0.34 * S,
        stoneD: 0.20 * S,
        rBulb: 0.030 * S,
        hasExtras: hasArenaStonesAndCattails ? 1 : 0,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matMud = makeMat('mat_reed_mud', 'stone_mineral', {
        color: pal.mud, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle', aoBottom: 0.52, aoTop: 0.98
    });
    const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03,
        microKind: 'stone', weathering: 'subtle', aoBottom: 0.60, aoTop: 1.0
    });
    const matMoss = makeMat('mat_reed_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02,
        aoBottom: 0.56, aoTop: 1.0
    });
    const matStalk = makeMat('mat_reed_stalk', 'primary_surface', {
        color: pal.stalk, roughness: 0.48, metalness: 0.04,
        aoBottom: 0.50, aoTop: 1.0
    });
    const matBlade = makeMat('mat_reed_blade', 'secondary_trim', {
        color: pal.blade, roughness: 0.44, metalness: 0.04,
        aoBottom: 0.52, aoTop: 1.0
    });
    const matCattail = makeMat('mat_reed_cattail', 'cloth_accent', {
        color: pal.cattail, roughness: 0.88, metalness: 0.02,
        microKind: 'cloth', aoBottom: 0.64, aoTop: 1.0
    });
    const matPad = makeMat('mat_marsh_pad', 'primary_surface', {
        color: pal.pad, roughness: 0.30, metalness: 0.06,
        aoBottom: 0.65, aoTop: 1.0
    });
    const matBrass = makeMat('mat_arena_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.78, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.verdant_marsh;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reed_mud) matByName.mat_reed_mud.color.set(p.mud);
        if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
        if (matByName.mat_reed_moss) matByName.mat_reed_moss.color.set(p.moss);
        if (matByName.mat_reed_stalk) matByName.mat_reed_stalk.color.set(p.stalk);
        if (matByName.mat_reed_blade) matByName.mat_reed_blade.color.set(p.blade);
        if (matByName.mat_reed_cattail) matByName.mat_reed_cattail.color.set(p.cattail);
        if (matByName.mat_marsh_pad) matByName.mat_marsh_pad.color.set(p.pad);
        if (matByName.mat_arena_brass) matByName.mat_arena_brass.color.set(p.brass);
        if (matByName.mat_spore_glow) {
            matByName.mat_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_spore_glow, g, 0.18);
            setNightEmissive(matByName.mat_spore_glow, g, 1.55);
        }
    });

    // 1. Primary Grounded Mud Mound & Moss Cushions
    const mudGeo = makeSmoothBlob(L.rMound, {
        wSeg: lodSeg(14, 8), hSeg: lodSeg(10, 6), amp: 0.08, freq: 2.2,
        scaleX: 1.08, scaleY: 0.24, scaleZ: 0.98, seed: 11
    });
    const mudMound = markNamedPart(makeMesh('reed_mud_mound', mudGeo, matMud));
    mudMound.position.set(0, L.moundH * 0.58, 0);
    animGroup.add(mudMound);

    const mossConfigs = [
        { name: 'reed_moss_cushion_1', r: L.spread * 0.42, pos: [L.spread * 0.34, L.moundH * 0.78, L.spread * 0.22], sx: 1.22, sy: 0.46, sz: 1.05, seed: 23 },
        { name: 'reed_moss_cushion_2', r: L.spread * 0.36, pos: [-L.spread * 0.26, L.moundH * 0.74, -L.spread * 0.34], sx: 1.15, sy: 0.44, sz: 1.12, seed: 37 }
    ];
    for (const mc of mossConfigs) {
        const mGeo = makeSmoothBlob(mc.r, {
            wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 5), amp: 0.10, freq: 2.5,
            scaleX: mc.sx, scaleY: mc.sy, scaleZ: mc.sz, seed: mc.seed
        });
        const mMesh = markNamedPart(makeMesh(mc.name, mGeo, matMoss));
        mMesh.position.set(mc.pos[0], mc.pos[1], mc.pos[2]);
        animGroup.add(mMesh);
    }

    const pebbleConfigs = [
        { name: 'river_pebble_1', r: 0.075 * S, pos: [L.spread * 0.64, L.moundH * 0.62, L.spread * 0.36], sx: 1.32, sy: 0.56, sz: 1.05, rotY: 0.45, seed: 41 },
        { name: 'river_pebble_2', r: 0.062 * S, pos: [L.spread * 0.52, L.moundH * 0.58, -L.spread * 0.48], sx: 1.18, sy: 0.52, sz: 1.24, rotY: -0.62, seed: 53 }
    ];
    for (const pc of pebbleConfigs) {
        const pGeo = bakeConvexEdgeHighlight(makeSmoothBlob(pc.r, {
            wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.09, freq: 2.4,
            scaleX: pc.sx, scaleY: pc.sy, scaleZ: pc.sz, seed: pc.seed
        }));
        const pMesh = makeMesh(pc.name, pGeo, matStone);
        pMesh.position.set(pc.pos[0], pc.pos[1], pc.pos[2]);
        pMesh.rotation.y = pc.rotY;
        animGroup.add(pMesh);
    }

    // 2. Sculpted Curved Reed Stalks + Coaxial Cattail Seed Heads
    const stalkLayouts = [
        { x: 0.02, z: -0.02, hFac: 1.00, leanAng: 0.35, leanDist: 0.14, hasCattail: true },
        { x: 0.24, z: -0.10, hFac: 0.94, leanAng: -0.25, leanDist: 0.20, hasCattail: true },
        { x: -0.18, z: -0.22, hFac: 0.90, leanAng: 2.35, leanDist: 0.18, hasCattail: true },
        { x: 0.32, z: 0.18, hFac: 0.84, leanAng: 0.68, leanDist: 0.22, hasCattail: true },
        { x: -0.04, z: -0.34, hFac: 0.88, leanAng: -1.42, leanDist: 0.21, hasCattail: true },
        { x: 0.12, z: 0.28, hFac: 0.78, leanAng: 1.18, leanDist: 0.24, hasCattail: false },
        { x: -0.34, z: -0.06, hFac: 0.76, leanAng: 3.02, leanDist: 0.20, hasCattail: false },
        { x: 0.42, z: -0.26, hFac: 0.72, leanAng: -0.62, leanDist: 0.25, hasCattail: false },
        { x: -0.22, z: 0.16, hFac: 0.68, leanAng: 2.05, leanDist: 0.18, hasCattail: false }
    ];

    const cattailGeo = hasArenaStonesAndCattails ? makeLatheProfile([
        [0, -L.cattailLen * 0.56],
        [L.rCattail * 0.42, -L.cattailLen * 0.52],
        [L.rCattail * 0.95, -L.cattailLen * 0.38],
        [L.rCattail, -L.cattailLen * 0.08],
        [L.rCattail * 0.98, L.cattailLen * 0.28],
        [L.rCattail * 0.72, L.cattailLen * 0.46],
        [L.rCattail * 0.24, L.cattailLen * 0.54],
        [L.rCattail * 0.14, L.cattailLen * 0.76],
        [0, L.cattailLen * 0.86]
    ], lodSeg(12, 8)) : null;

    const upAxisVec = new THREE.Vector3(0, 1, 0);
    const tangentVec = new THREE.Vector3();
    const orientQuat = new THREE.Quaternion();
    let cattailIndex = 0;

    for (const [idx, sl] of stalkLayouts.entries()) {
        const bx = sl.x * L.spread;
        const bz = sl.z * L.spread;
        const baseY = L.moundH * 0.32;
        const h = L.reedH * sl.hFac;
        const dx = Math.cos(sl.leanAng) * sl.leanDist * L.spread;
        const dz = Math.sin(sl.leanAng) * sl.leanDist * L.spread;
        const microX = (rand() - 0.5) * 0.03 * S;
        const microZ = (rand() - 0.5) * 0.03 * S;

        const p0 = [bx, baseY, bz];
        const p1 = [bx + dx * 0.24 + microX * 0.4, baseY + h * 0.36, bz + dz * 0.24 + microZ * 0.4];
        const p2 = [bx + dx * 0.66 + microX * 0.8, baseY + h * 0.72, bz + dz * 0.66 + microZ * 0.8];
        const p3 = [bx + dx + microX, baseY + h, bz + dz + microZ];

        const stalkGeo = makeTaperedTube(
            [p0, p1, p2, p3],
            [L.rStalkBase * 1.15, L.rStalkBase * 0.92, L.rStalkBase * 0.68, L.rStalkTip],
            lodSeg(10, 6),
            lodSeg(7, 5)
        );
        const stalkMesh = makeMesh(`reed_stalk_${idx + 1}`, stalkGeo, matStalk);
        if (idx < 3) markNamedPart(stalkMesh);
        animGroup.add(stalkMesh);

        if (hasArenaStonesAndCattails && sl.hasCattail && cattailGeo) {
            cattailIndex += 1;
            const cx = p2[0] * 0.58 + p3[0] * 0.42;
            const cy = p2[1] * 0.58 + p3[1] * 0.42;
            const cz = p2[2] * 0.58 + p3[2] * 0.42;
            tangentVec.set(p3[0] - p2[0], p3[1] - p2[1], p3[2] - p2[2]).normalize();
            orientQuat.setFromUnitVectors(upAxisVec, tangentVec);

            const headMesh = makeMesh(`cattail_head_${cattailIndex}`, cattailGeo, matCattail);
            headMesh.position.set(cx, cy, cz);
            headMesh.quaternion.copy(orientQuat);
            if (cattailIndex <= 2) markNamedPart(headMesh);
            animGroup.add(headMesh);
        }
    }
    if (cattailGeo) cattailGeo.dispose();

    // 3. Arching Sword-Blade Reed Leaves (360-Degree Silhouette Volume)
    const bladeCount = 8;
    for (let b = 0; b < bladeCount; b++) {
        const ang = (b / bladeCount) * Math.PI * 2 + 0.28 + (rand() - 0.5) * 0.16;
        const rStart = L.spread * (0.16 + (b % 3) * 0.08);
        const reach = L.spread * (0.78 + (b % 2) * 0.24);
        const bh = L.reedH * (0.44 + (b % 3) * 0.10);
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);

        const bPts = [
            [ca * rStart, L.moundH * 0.42, sa * rStart],
            [ca * (rStart + reach * 0.34), L.moundH * 0.42 + bh * 0.58, sa * (rStart + reach * 0.34)],
            [ca * (rStart + reach * 0.74), L.moundH * 0.42 + bh * 0.92, sa * (rStart + reach * 0.74)],
            [ca * (rStart + reach), L.moundH * 0.42 + bh * 0.76, sa * (rStart + reach)]
        ];
        const bladeGeo = makeTaperedTube(
            bPts,
            [L.bladeW * 0.68, L.bladeW, L.bladeW * 0.62, L.bladeW * 0.12],
            lodSeg(8, 5),
            lodSeg(6, 4),
            { profile: 'ribbon', aspect: 0.24, normalHint: [0, 1, 0] }
        );
        const bladeMesh = makeMesh(`reed_blade_${b + 1}`, bladeGeo, matBlade);
        if (b < 2) markNamedPart(bladeMesh);
        animGroup.add(bladeMesh);
    }

    // 4. Bioluminescent Marsh Spore Bulbs (Night Accent <= 10% Surface Area)
    const sporeSpecs = [
        { bx: L.spread * 0.28, bz: L.spread * 0.34, tx: L.spread * 0.46, ty: L.reedH * 0.42, tz: L.spread * 0.50 },
        { bx: -L.spread * 0.18, bz: -L.spread * 0.36, tx: -L.spread * 0.34, ty: L.reedH * 0.48, tz: -L.spread * 0.52 },
        { bx: L.spread * 0.36, bz: -L.spread * 0.22, tx: L.spread * 0.56, ty: L.reedH * 0.36, tz: -L.spread * 0.32 }
    ];
    const bulbGeo = makeSmoothBlob(L.rBulb, {
        wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 5), amp: 0.06,
        scaleX: 0.92, scaleY: 1.24, scaleZ: 0.92, seed: 71
    });
    for (const [si, sp] of sporeSpecs.entries()) {
        const stemGeo = makeTaperedTube(
            [
                [sp.bx, L.moundH * 0.40, sp.bz],
                [(sp.bx + sp.tx) * 0.5, sp.ty * 0.68, (sp.bz + sp.tz) * 0.5],
                [sp.tx, sp.ty, sp.tz]
            ],
            [0.011 * S, 0.008 * S, 0.006 * S],
            lodSeg(7, 5),
            lodSeg(6, 4)
        );
        const stemMesh = makeMesh(`spore_stem_${si + 1}`, stemGeo, matStalk);
        const bulbMesh = makeMesh(`spore_bulb_${si + 1}`, bulbGeo, matGlow, false);
        bulbMesh.position.set(sp.tx, sp.ty + L.rBulb * 0.72, sp.tz);
        if (si === 0) markNamedPart(bulbMesh);
        animGroup.add(stemMesh, bulbMesh);
    }
    bulbGeo.dispose();

    // 5. Optional Asymmetric Arena Marker Stone, Carved Emblem Decal & Marsh Pads
    if (hasArenaStonesAndCattails) {
        const stoneX = -L.spread * 0.56;
        const stoneZ = L.spread * 0.46;
        const stoneGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(L.stoneW, L.stoneH, L.stoneD, 0.045 * S, 2, L.smoothness, 0.84)
        );
        const arenaStone = markNamedPart(makeMesh('arena_marker_stone', stoneGeo, matStone));
        arenaStone.position.set(stoneX, L.moundH * 0.48 + L.stoneH * 0.5, stoneZ);
        animGroup.add(arenaStone);

        const collarGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(L.stoneW * 1.06, 0.042 * S, L.stoneD * 1.06, 0.014 * S, 2, 2.5)
        );
        const stoneCollar = makeMesh('arena_stone_collar', collarGeo, matBrass);
        stoneCollar.position.set(stoneX, L.moundH * 0.48 + 0.065 * S, stoneZ);
        animGroup.add(stoneCollar);

        const emblemMat = makeCanvasDecal('mat_arena_emblem', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            const cx = w * 0.5;
            const cy = h * 0.5;
            const rad = w * 0.44;
            ctx2d.fillStyle = '#4B525E';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx2d.fill();

            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = w * 0.045;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
            ctx2d.stroke();

            ctx2d.fillStyle = pal.brass;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy - rad * 0.62);
            ctx2d.lineTo(cx + rad * 0.36, cy);
            ctx2d.lineTo(cx, cy + rad * 0.62);
            ctx2d.lineTo(cx - rad * 0.36, cy);
            ctx2d.closePath();
            ctx2d.fill();

            ctx2d.fillStyle = '#3B424D';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rad * 0.18, 0, Math.PI * 2);
            ctx2d.fill();
        }, { width: 512, height: 512, roughness: 0.34, metalness: 0.32, clipCircle: true });

        mountSurfaceDecal('arena_stone_emblem', arenaStone, emblemMat, [L.stoneW * 0.58, L.stoneW * 0.58], {
            face: '+z',
            shape: 'circle',
            offsetUV: [0, 0.025 * S],
            surfaceOffset: 0.006 * S,
            conformToSurface: 'auto',
            parent: animGroup
        });

        const flankGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.11 * S, {
            wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 5), amp: 0.11, freq: 2.3,
            scaleX: 1.18, scaleY: 0.74, scaleZ: 1.05, seed: 89
        }));
        const flankStone = makeMesh('arena_flank_stone', flankGeo, matStone);
        flankStone.position.set(stoneX - 0.16 * S, L.moundH * 0.58 + 0.04 * S, stoneZ - 0.14 * S);
        animGroup.add(flankStone);

        const padPts = [];
        const padSegs = 12;
        const padR = 0.14 * S;
        for (let k = 0; k <= padSegs; k++) {
            const a = 0.24 + (k / padSegs) * (Math.PI * 2 - 0.48);
            padPts.push([Math.cos(a) * padR, Math.sin(a) * padR]);
        }
        padPts.push([0, 0]);
        const padGeo = makeBeveledExtrude(padPts, 0.018 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.008 * S });
        const padConfigs = [
            { name: 'marsh_pad_1', pos: [L.spread * 0.58, L.moundH * 0.84, L.spread * 0.06], rotY: 0.8, scale: 1.05 },
            { name: 'marsh_pad_2', pos: [-L.spread * 0.44, L.moundH * 0.82, -L.spread * 0.46], rotY: -1.9, scale: 0.86 }
        ];
        for (const pd of padConfigs) {
            const padMesh = makeMesh(pd.name, padGeo, matPad);
            padMesh.position.set(pd.pos[0], pd.pos[1], pd.pos[2]);
            padMesh.rotation.y = pd.rotY;
            padMesh.scale.set(pd.scale, 1, pd.scale);
            animGroup.add(padMesh);
        }
        padGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('tile_center', animGroup, [0, L.moundH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.moundH * 0.5, L.moundRz + 0.06 * S], [0, 0, 0], { accepts: ['pickup', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_reed_clump_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider([mudMound], { name: 'col_reed_mound_base', type: 'box', parentNode: animGroup, layer: 'terrain' });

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