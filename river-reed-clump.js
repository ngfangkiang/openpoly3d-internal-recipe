// Asset: river_reed_clump | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl-chibi riverside cattail & reed diorama clump with mud bank, shallow pool, driftwood, and lily blossom.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'river_reed_clump',
    name: 'River Reed Clump',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_scatter', 'waterline_prop', 'night_fireflies'],
    sceneTags: ['nature', 'river', 'reed', 'cattail', 'marsh', 'foliage', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'summer_emerald', options: ['summer_emerald', 'autumn_gold', 'marsh_twilight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        reedHeight: { type: 'number', group: 'proportion', default: 1.25, min: 0.9, max: 1.65, step: 0.15 },
        clumpSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.1 },
        cattailCount: { type: 'number', group: 'structure', default: 7, min: 4, max: 11, step: 1 },
        hasLilyAndDriftwood: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Summer Cattail Bank',
            values: { season: 'summer_emerald', accentColor: '', reedHeight: 1.25, clumpSpread: 1.0, cattailCount: 7, hasLilyAndDriftwood: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Shoots',
            values: { season: 'summer_emerald', accentColor: '', reedHeight: 0.9, clumpSpread: 0.75, cattailCount: 4, hasLilyAndDriftwood: false, nightMode: false }
        },
        grand_max: {
            label: 'Lush Autumn Marsh',
            values: { season: 'autumn_gold', accentColor: '', reedHeight: 1.65, clumpSpread: 1.25, cattailCount: 11, hasLilyAndDriftwood: true, nightMode: false }
        },
        night_or_state: {
            label: 'Firefly Twilight',
            values: { season: 'marsh_twilight', accentColor: '#7CFF6B', reedHeight: 1.35, clumpSpread: 1.05, cattailCount: 8, hasLilyAndDriftwood: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Golden Reed Thicket',
            values: { season: 'autumn_gold', accentColor: '#FF9E2C', reedHeight: 1.1, clumpSpread: 1.15, cattailCount: 9, hasLilyAndDriftwood: false, nightMode: false }
        }
    },
    relatedAssets: ['mossy_river_boulder', 'wooden_fishing_pier', 'lily_pad_cluster', 'weeping_willow_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['summer_emerald', 'autumn_gold', 'marsh_twilight'], 'summer_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const reedHeight = clamp(options.reedHeight, 0.9, 1.65, 1.25);
    const clumpSpread = clamp(options.clumpSpread, 0.75, 1.25, 1.0);
    const cattailCount = clampInt(options.cattailCount, 4, 11, 7);
    const hasLilyAndDriftwood = options.hasLilyAndDriftwood !== undefined ? Boolean(options.hasLilyAndDriftwood) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, accentColor, reedHeight, clumpSpread, cattailCount, hasLilyAndDriftwood, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        summer_emerald: {
            stalk: '#449242', tip: '#76BF4E', cattail: '#5C3822', mud: '#6E553F',
            stone: '#7C868F', wood: '#8A6443', moss: '#5BA948', water: '#4FA9C4',
            blossom: '#FF8AA8', glow: '#D9FF5B'
        },
        autumn_gold: {
            stalk: '#8B9A3E', tip: '#D4A847', cattail: '#4E2E1B', mud: '#6A523B',
            stone: '#83827C', wood: '#7D583B', moss: '#7D9E42', water: '#589EB0',
            blossom: '#FFF1D0', glow: '#FFB84D'
        },
        marsh_twilight: {
            stalk: '#2E6F52', tip: '#4E9A74', cattail: '#472B1E', mud: '#50423A',
            stone: '#66717E', wood: '#664B3A', moss: '#3B7E58', water: '#367A99',
            blossom: '#F79AC0', glow: '#7CFF6B'
        }
    };
    const pal = PALETTES[season] || PALETTES.summer_emerald;
    const accentHex = resolveHex(accentColor, pal.glow);
    const blossomHex = resolveHex(accentColor, pal.blossom);

    const L = strictLayout({
        reedHeight,
        clumpSpread,
        cattailCount,
        hasLilyAndDriftwood: hasLilyAndDriftwood ? 1 : 0,
        rBank: 0.52 * clumpSpread,
        bankH: 0.11,
        rHummock: 0.34 * clumpSpread,
        hummockH: 0.14,
        rPool: 0.30 * clumpSpread,
        poolY: 0.068,
        rStalkBase: 0.017,
        rStalkTip: 0.0065,
        rCattail: 0.029,
        cattailLen: 0.185 * (0.85 + 0.15 * reedHeight),
        rFirefly: 0.021
    });

    const matMud = makeMat('mat_reed_mud', 'stone_mineral', {
        color: pal.mud, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matCattail = makeMat('mat_reed_cattail', 'cloth_accent', {
        color: pal.cattail, roughness: 0.86, metalness: 0.02, microKind: 'cloth'
    });
    const matDriftwood = makeMat('mat_reed_driftwood', 'wood_natural', {
        color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'bark', weathering: 'subtle'
    });
    const matStone = makeMat('mat_reed_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.64, metalness: 0.04, microKind: 'stone'
    });
    const matStalk = makeMat('mat_reed_stalk', 'primary_surface', {
        color: pal.stalk, roughness: 0.48, metalness: 0.04, aoBottom: 0.56, aoTop: 1.04
    });
    const matTip = makeMat('mat_reed_blade_tip', 'secondary_trim', {
        color: pal.tip, roughness: 0.42, metalness: 0.05, aoBottom: 0.62, aoTop: 1.05
    });
    const matMoss = makeMat('mat_reed_moss', 'secondary_trim', {
        color: pal.moss, roughness: 0.76, metalness: 0.02
    });
    const matBlossom = makeMat('mat_reed_blossom', 'organic_skin', {
        color: blossomHex, roughness: 0.34, metalness: 0.04
    });
    const matWater = makeMat('mat_reed_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.76, depthWrite: false
    });
    const matFirefly = makeMat('mat_reed_firefly', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.04,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.18,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.summer_emerald;
        const glow = rHex(applied.accentColor, p.glow);
        const petal = rHex(applied.accentColor, p.blossom);
        if (matByName.mat_reed_mud) matByName.mat_reed_mud.color.set(p.mud);
        if (matByName.mat_reed_cattail) matByName.mat_reed_cattail.color.set(p.cattail);
        if (matByName.mat_reed_driftwood) matByName.mat_reed_driftwood.color.set(p.wood);
        if (matByName.mat_reed_stone) matByName.mat_reed_stone.color.set(p.stone);
        if (matByName.mat_reed_stalk) matByName.mat_reed_stalk.color.set(p.stalk);
        if (matByName.mat_reed_blade_tip) matByName.mat_reed_blade_tip.color.set(p.tip);
        if (matByName.mat_reed_moss) matByName.mat_reed_moss.color.set(p.moss);
        if (matByName.mat_reed_blossom) matByName.mat_reed_blossom.color.set(petal);
        if (matByName.mat_reed_water) matByName.mat_reed_water.color.set(p.water);
        if (matByName.mat_reed_firefly) {
            matByName.mat_reed_firefly.color.set(glow);
            setDayEmissive(matByName.mat_reed_firefly, glow, 0.18);
            setNightEmissive(matByName.mat_reed_firefly, glow, 1.55);
        }
    });

    // 1. Sculpted Riverbank Plinth, Mossy Hummock & Shallow Pool
    const bankGeo = makeLatheProfile([
        [0, 0],
        [L.rBank * 0.94, 0],
        [L.rBank, L.bankH * 0.34],
        [L.rBank * 0.92, L.bankH * 0.82],
        [L.rBank * 0.64, L.bankH],
        [0, L.bankH * 0.92]
    ], lodSeg(18, 12), [1.06, 1.0, 0.94]);
    const bankMesh = markNamedPart(makeMesh('reed_bank_base', bankGeo, matMud));
    animGroup.add(bankMesh);

    const hummockMesh = markNamedPart(makeMesh(
        'reed_mud_hummock',
        makeSmoothBlob(L.rHummock, { wSeg: lodSeg(12, 8), hSeg: lodSeg(9, 6), amp: 0.11, scaleX: 1.08, scaleY: 0.44, scaleZ: 1.0, seed: 19 }),
        matMud
    ));
    hummockMesh.position.set(-0.08 * L.clumpSpread, L.bankH * 0.82, -0.06 * L.clumpSpread);
    animGroup.add(hummockMesh);

    const mossCap = makeMesh(
        'reed_hummock_moss',
        makeSmoothBlob(L.rHummock * 0.72, { wSeg: lodSeg(10, 8), hSeg: lodSeg(7, 6), amp: 0.12, scaleX: 1.15, scaleY: 0.28, scaleZ: 0.96, seed: 37 }),
        matMoss
    );
    mossCap.position.set(-0.10 * L.clumpSpread, L.bankH + 0.048, -0.07 * L.clumpSpread);
    animGroup.add(mossCap);

    const poolGeo = makeLatheProfile([
        [0, 0],
        [L.rPool * 0.96, 0],
        [L.rPool, 0.014],
        [L.rPool * 0.85, 0.022],
        [0, 0.024]
    ], lodSeg(16, 10), [1.14, 1.0, 0.88]);
    const poolMesh = markNamedPart(makeMesh('reed_water_pool', poolGeo, matWater, false));
    poolMesh.position.set(0.18 * L.clumpSpread, L.bankH - 0.006, 0.16 * L.clumpSpread);
    animGroup.add(poolMesh);

    const rippleDecalMat = makeCanvasDecal('mat_reed_water_ripples', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.strokeStyle = 'rgba(235, 252, 255, 0.65)';
        ctx2d.lineWidth = 8;
        for (const rFrac of [0.22, 0.34, 0.44]) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * rFrac, 0.25, Math.PI * 1.72);
            ctx2d.stroke();
        }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.12, metalness: 0.05 });
    mountSurfaceDecal('reed_pool_ripples', poolMesh, rippleDecalMat, [L.rPool * 1.48, L.rPool * 1.48], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005, parent: animGroup
    });

    // 2. Sculpted Cattail Stalks + Velvet Seed Spikes
    const cattailHeadGeo = makeLatheProfile([
        [0, 0],
        [L.rCattail * 0.72, L.cattailLen * 0.08],
        [L.rCattail, L.cattailLen * 0.28],
        [L.rCattail * 1.02, L.cattailLen * 0.72],
        [L.rCattail * 0.76, L.cattailLen * 0.92],
        [0, L.cattailLen]
    ], lodSeg(10, 8));
    const cattailCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rCattail * 0.85, 0.006],
        [L.rCattail * 0.62, 0.024],
        [0, 0.026]
    ], lodSeg(8, 6));

    const upVec = new THREE.Vector3(0, 1, 0);
    const dirVec = new THREE.Vector3();
    const headQuat = new THREE.Quaternion();
    const stalkAnchors = [];
    const goldenAngle = 2.3999632;

    for (let i = 0; i < L.cattailCount; i++) {
        const tIdx = i / Math.max(1, L.cattailCount - 1);
        const ringR = (0.04 + 0.20 * Math.sqrt((i + 0.5) / L.cattailCount)) * L.clumpSpread;
        const ang = i * goldenAngle + (rand() - 0.5) * 0.25;
        const bx = -0.07 * L.clumpSpread + Math.cos(ang) * ringR;
        const bz = -0.05 * L.clumpSpread + Math.sin(ang) * ringR;
        const hStalk = L.reedHeight * (0.74 + 0.28 * (1 - tIdx * 0.55) + (rand() - 0.5) * 0.14);
        const leanMag = (0.10 + 0.20 * (ringR / (0.24 * L.clumpSpread))) * L.clumpSpread;
        const lx = Math.cos(ang) * leanMag;
        const lz = Math.sin(ang) * leanMag;
        const baseY = L.bankH * 0.68;

        const p0 = [bx, baseY, bz];
        const p1 = [bx + lx * 0.22, baseY + hStalk * 0.34, bz + lz * 0.22];
        const p2 = [bx + lx * 0.62, baseY + hStalk * 0.70, bz + lz * 0.62];
        const p3 = [bx + lx, baseY + hStalk, bz + lz];

        const stalkGeo = makeTaperedTube(
            [p0, p1, p2, p3],
            [L.rStalkBase, L.rStalkBase * 0.84, L.rStalkBase * 0.62, L.rStalkTip],
            lodSeg(10, 7), lodSeg(6, 5), { capEnds: true }
        );
        const stalkMesh = makeMesh(`reed_stalk_${i + 1}`, stalkGeo, i % 3 === 0 ? matTip : matStalk);
        animGroup.add(stalkMesh);

        // Place plump velvet cattail head along the upper p2 -> p3 segment
        const headStartT = 0.22;
        const hx = p2[0] + (p3[0] - p2[0]) * headStartT;
        const hy = p2[1] + (p3[1] - p2[1]) * headStartT;
        const hz = p2[2] + (p3[2] - p2[2]) * headStartT;
        dirVec.set(p3[0] - p2[0], p3[1] - p2[1], p3[2] - p2[2]).normalize();
        headQuat.setFromUnitVectors(upVec, dirVec);

        const headMesh = makeMesh(`reed_cattail_head_${i + 1}`, cattailHeadGeo, matCattail);
        headMesh.position.set(hx, hy, hz);
        headMesh.quaternion.copy(headQuat);
        if (i === 0) markNamedPart(headMesh);
        animGroup.add(headMesh);

        const collarMesh = makeMesh(`reed_cattail_collar_${i + 1}`, cattailCollarGeo, matTip);
        collarMesh.position.set(hx - dirVec.x * 0.016, hy - dirVec.y * 0.016, hz - dirVec.z * 0.016);
        collarMesh.quaternion.copy(headQuat);
        animGroup.add(collarMesh);

        stalkAnchors.push({ tip: p3, headTop: [hx + dirVec.x * L.cattailLen, hy + dirVec.y * L.cattailLen, hz + dirVec.z * L.cattailLen] });
    }
    cattailHeadGeo.dispose();
    cattailCollarGeo.dispose();

    // 3. Layered Arching Sword-Like Reed Blades (Ribbon Tubes with True 3D Thickness)
    const bladeCount = Math.min(20, L.cattailCount * 2 + 4);
    for (let b = 0; b < bladeCount; b++) {
        const ang = (b / bladeCount) * Math.PI * 2 + (rand() - 0.5) * 0.28;
        const isOuter = b % 2 === 0;
        const ringR = (isOuter ? (0.14 + rand() * 0.15) : (0.04 + rand() * 0.10)) * L.clumpSpread;
        const bx = -0.06 * L.clumpSpread + Math.cos(ang) * ringR;
        const bz = -0.04 * L.clumpSpread + Math.sin(ang) * ringR;
        const bHeight = L.reedHeight * (isOuter ? (0.44 + rand() * 0.30) : (0.62 + rand() * 0.28));
        const archOut = (isOuter ? 0.30 + rand() * 0.16 : 0.16 + rand() * 0.12) * L.clumpSpread;
        const droopY = isOuter ? bHeight * 0.86 : bHeight * 0.96;
        const baseY = L.bankH * 0.65;

        const pts = [
            [bx, baseY, bz],
            [bx + Math.cos(ang) * archOut * 0.22, baseY + bHeight * 0.45, bz + Math.sin(ang) * archOut * 0.22],
            [bx + Math.cos(ang) * archOut * 0.66, baseY + bHeight * 0.84, bz + Math.sin(ang) * archOut * 0.66],
            [bx + Math.cos(ang) * archOut, baseY + droopY, bz + Math.sin(ang) * archOut]
        ];
        const bladeGeo = makeTaperedTube(
            pts,
            [0.032, 0.036, 0.022, 0.004],
            lodSeg(8, 6), lodSeg(6, 4),
            {
                profile: 'ribbon', aspect: 0.24, capEnds: true,
                widthHint: [-Math.sin(ang), 0, Math.cos(ang)]
            }
        );
        const bladeMesh = makeMesh(`reed_blade_${b + 1}`, bladeGeo, b % 3 === 1 ? matTip : matStalk);
        animGroup.add(bladeMesh);
    }

    // 4. Hero Asymmetric Accents: Driftwood Snag, River Cobbles & Water-Lily Blossom
    if (hasLilyAndDriftwood) {
        const logPts = [
            [-0.42 * L.clumpSpread, L.bankH * 0.72, 0.12 * L.clumpSpread],
            [-0.24 * L.clumpSpread, L.bankH + 0.045, 0.22 * L.clumpSpread],
            [-0.04 * L.clumpSpread, L.bankH + 0.038, 0.28 * L.clumpSpread],
            [0.14 * L.clumpSpread, L.bankH + 0.015, 0.25 * L.clumpSpread]
        ];
        const driftwoodLog = markNamedPart(makeMesh(
            'reed_driftwood_log',
            makeTaperedTube(logPts, [0.062, 0.056, 0.046, 0.032], lodSeg(10, 7), lodSeg(8, 6), { capEnds: true }),
            matDriftwood
        ));
        animGroup.add(driftwoodLog);

        const forkPts = [
            [-0.18 * L.clumpSpread, L.bankH + 0.045, 0.23 * L.clumpSpread],
            [-0.12 * L.clumpSpread, L.bankH + 0.115, 0.30 * L.clumpSpread],
            [-0.07 * L.clumpSpread, L.bankH + 0.165, 0.34 * L.clumpSpread]
        ];
        animGroup.add(makeMesh(
            'reed_driftwood_fork',
            makeTaperedTube(forkPts, [0.030, 0.022, 0.013], lodSeg(6, 5), lodSeg(6, 5), { capEnds: true }),
            matDriftwood
        ));

        for (const [mi, mx, my, mz, mr] of [
            [1, -0.26 * L.clumpSpread, L.bankH + 0.088, 0.21 * L.clumpSpread, 0.052],
            [2, -0.06 * L.clumpSpread, L.bankH + 0.078, 0.27 * L.clumpSpread, 0.042]
        ]) {
            const mossPuff = makeMesh(
                `reed_log_moss_${mi}`,
                makeSmoothBlob(mr, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.0, seed: mi * 17 }),
                matMoss
            );
            mossPuff.position.set(mx, my, mz);
            animGroup.add(mossPuff);
        }

        // Smooth river cobbles nestled along bank & pool rim
        const cobbleSpecs = [
            [1, -0.34 * L.clumpSpread, L.bankH * 0.78, -0.22 * L.clumpSpread, 0.095, 0.56],
            [2, 0.34 * L.clumpSpread, L.bankH * 0.74, -0.14 * L.clumpSpread, 0.078, 0.52],
            [3, 0.04 * L.clumpSpread, L.bankH * 0.76, 0.36 * L.clumpSpread, 0.064, 0.48],
            [4, -0.30 * L.clumpSpread, L.bankH * 0.72, 0.28 * L.clumpSpread, 0.058, 0.54]
        ];
        for (const [ci, cx, cy, cz, rCob, sy] of cobbleSpecs) {
            const cob = makeMesh(
                `reed_cobble_${ci}`,
                makeSmoothBlob(rCob, { wSeg: 9, hSeg: 7, amp: 0.08, scaleX: 1.24, scaleY: sy, scaleZ: 0.94, seed: 50 + ci * 13 }),
                matStone
            );
            cob.position.set(cx, cy, cz);
            cob.rotation.y = ci * 1.15;
            animGroup.add(cob);
        }

        // Notched vinyl water-lily pads seated proud of pool surface + 6-petal blossom
        const makePadPoints = (rPad) => {
            const pts = [[0, 0]];
            const steps = 14;
            const gapHalf = 0.24;
            for (let k = 0; k <= steps; k++) {
                const a = gapHalf + (k / steps) * (Math.PI * 2 - gapHalf * 2);
                pts.push([Math.cos(a) * rPad, Math.sin(a) * rPad]);
            }
            return pts;
        };

        const pad1Pos = [0.22 * L.clumpSpread, L.bankH + 0.021, 0.17 * L.clumpSpread];
        const pad1 = markNamedPart(makeMesh(
            'reed_lily_pad_1',
            makeBeveledExtrude(makePadPoints(0.115 * L.clumpSpread), 0.014, 0.005, { axis: 'y', cornerRadius: 0.008 }),
            matTip
        ));
        pad1.position.set(pad1Pos[0], pad1Pos[1], pad1Pos[2]);
        pad1.rotation.y = 0.55;
        animGroup.add(pad1);

        const pad2 = makeMesh(
            'reed_lily_pad_2',
            makeBeveledExtrude(makePadPoints(0.078 * L.clumpSpread), 0.012, 0.004, { axis: 'y', cornerRadius: 0.006 }),
            matStalk
        );
        pad2.position.set(0.32 * L.clumpSpread, L.bankH + 0.020, 0.05 * L.clumpSpread);
        pad2.rotation.y = -2.15;
        animGroup.add(pad2);

        const petalGeo = makeSmoothBlob(0.036, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.62, scaleY: 0.42, scaleZ: 1.38, seed: 88 });
        for (let p = 0; p < 6; p++) {
            const a = (p / 6) * Math.PI * 2 + 0.3;
            const petal = makeMesh(`reed_blossom_petal_${p + 1}`, petalGeo, matBlossom);
            petal.position.set(pad1Pos[0] + Math.cos(a) * 0.032, pad1Pos[1] + 0.026, pad1Pos[2] + Math.sin(a) * 0.032);
            petal.rotation.set(-0.34, -a + Math.PI * 0.5, 0);
            animGroup.add(petal);
        }
        petalGeo.dispose();

        const blossomCore = makeMesh(
            'reed_blossom_core',
            makeSmoothBlob(0.022, { wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 0.72, seed: 91 }),
            matFirefly, false
        );
        blossomCore.position.set(pad1Pos[0], pad1Pos[1] + 0.032, pad1Pos[2]);
        animGroup.add(blossomCore);
    }

    // 5. Localized Hovering Fireflies (Glows in Night Mode; Subtle Dewdrop Beads in Day)
    const fireflyGeo = makeSmoothBlob(L.rFirefly, { wSeg: 8, hSeg: 6, amp: 0.04, seed: 101 });
    for (let f = 0; f < Math.min(3, stalkAnchors.length); f++) {
        const anchor = stalkAnchors[f].headTop;
        const ff = makeMesh(`reed_firefly_${f + 1}`, fireflyGeo, matFirefly, false);
        ff.position.set(
            anchor[0] + (f === 0 ? 0.11 : f === 1 ? -0.10 : 0.06),
            anchor[1] + (f === 2 ? -0.14 : 0.07),
            anchor[2] + (f === 1 ? 0.10 : -0.07)
        );
        ff.userData.allowFloat = true;
        animGroup.add(ff);
    }
    fireflyGeo.dispose();

    // 6. Standard Static Diorama Sockets & Analytical Colliders
    addSocket('tile_center', animGroup, [0, L.bankH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0.16 * L.clumpSpread, L.bankH + 0.02, L.rBank + 0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(bankMesh, { name: 'col_reed_bank', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(animGroup, { name: 'col_reed_clump', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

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