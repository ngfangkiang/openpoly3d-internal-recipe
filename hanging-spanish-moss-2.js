// Asset: hanging_spanish_moss | Pack: swamp_marsh | OpenPoly3D V1.0 Recipe
// Grounded gnarled cypress bough diorama with multi-layered cascading Spanish moss curtains,
// shelf fungi, bayou puddle plinth, skinned wind-sway hero drapes, and bioluminescent dewdrop accents.

export const meta = {
    id: 'hanging_spanish_moss',
    name: 'Hanging Spanish Moss',
    pack: 'swamp_marsh',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_sway', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['moss', 'spanish_moss', 'swamp', 'marsh', 'foliage', 'epiphyte', 'cypress', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bayou_silver', options: ['bayou_silver', 'emerald_cypress', 'autumn_bog'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        drapeLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.35, step: 0.1 },
        curtainDensity: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasSwampFlora: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Bayou Silver Moss',
            values: { colorway: 'bayou_silver', accentColor: '', drapeLength: 1.0, curtainDensity: 2, hasSwampFlora: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Trimmed Young Bough',
            values: { colorway: 'bayou_silver', accentColor: '', drapeLength: 0.7, curtainDensity: 1, hasSwampFlora: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Lush Cypress Canopy',
            values: { colorway: 'emerald_cypress', accentColor: '', drapeLength: 1.3, curtainDensity: 3, hasSwampFlora: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Firefly Dew Bayou',
            values: { colorway: 'bayou_silver', accentColor: '#6FFFE9', drapeLength: 1.1, curtainDensity: 2, hasSwampFlora: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Autumn Bog Curtains',
            values: { colorway: 'autumn_bog', accentColor: '#FF9E2C', drapeLength: 1.2, curtainDensity: 3, hasSwampFlora: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['gnarled_cypress_tree', 'swamp_lily_pad_cluster', 'bayou_wooden_lantern_post', 'mossy_marsh_boulder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeTaperedTube, makeLatheProfile,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bayou_silver', 'emerald_cypress', 'autumn_bog'], 'bayou_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const drapeLength = clamp(options.drapeLength, 0.65, 1.35, 1.0);
    const curtainDensity = clampInt(options.curtainDensity, 1, 3, 2);
    const hasSwampFlora = options.hasSwampFlora !== undefined ? Boolean(options.hasSwampFlora) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, drapeLength, curtainDensity, hasSwampFlora, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        bayou_silver: {
            mossMain: '#8EA68A', mossPale: '#B8CCB1', bark: '#5F4838',
            peat: '#4B5046', water: '#3B7A75', flora: '#D67C4E', reed: '#4E7D4B', glow: '#78F5D4'
        },
        emerald_cypress: {
            mossMain: '#6FA36E', mossPale: '#A2CCA0', bark: '#593F2E',
            peat: '#464D44', water: '#2E6F78', flora: '#E09252', reed: '#3B7A47', glow: '#9CFF6B'
        },
        autumn_bog: {
            mossMain: '#9BA173', mossPale: '#C8C99E', bark: '#563D2F',
            peat: '#524942', water: '#4F6E65', flora: '#C95B3C', reed: '#7D7A3B', glow: '#FFAD42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bayou_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 1.66 * S,
        plinthH: 0.20 * S,
        plinthD: 1.32 * S,
        trunkX: -0.48 * S,
        trunkZ: -0.08 * S,
        boughY: 1.72 * S,
        boughSpanX: 0.74 * S,
        rTrunkBase: 0.16 * S,
        rBoughMid: 0.088 * S,
        rBoughTip: 0.036 * S,
        maxDrapeDrop: Math.min(1.22 * S, 0.88 * drapeLength * S),
        smooth: roleProfile.smoothness || 2.38
    });

    const matMossMain = makeMat('mat_moss_primary', 'primary_surface', {
        color: pal.mossMain, roughness: 0.88, metalness: 0.02,
        microKind: 'cloth_fold', aoBottom: 0.52, aoTop: 1.06, aoMode: 'warm'
    });
    const matMossPale = makeMat('mat_moss_pale', 'secondary_trim', {
        color: pal.mossPale, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold', aoBottom: 0.56, aoTop: 1.08, aoMode: 'warm'
    });
    const matBark = makeMat('mat_cypress_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.78, metalness: 0.02,
        microKind: 'bark', aoBottom: 0.55, aoTop: 1.04
    });
    const matPeat = makeMat('mat_plinth_peat', 'stone_mineral', {
        color: pal.peat, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', aoBottom: 0.54, aoTop: 1.02
    });
    const matWater = makeMat('mat_swamp_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.18,
        clearcoat: 0.62, clearcoatRoughness: 0.10, aoBottom: 0.85, aoTop: 1.05
    });
    const matFlora = makeMat('mat_flora_accent', 'cloth_accent', {
        color: pal.flora, roughness: 0.46, metalness: 0.04, aoBottom: 0.62, aoTop: 1.06
    });
    const matReed = makeMat('mat_swamp_reed', 'primary_surface', {
        color: pal.reed, roughness: 0.74, metalness: 0.02, aoBottom: 0.50, aoTop: 1.08
    });
    const matDewGlow = makeMat('mat_dew_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matLichenDecal = makeCanvasDecal('mat_swamp_lichen_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.fillStyle = pal.mossPale;
        ctx2d.globalAlpha = 0.82;
        for (let k = 0; k < 7; k++) {
            const ang = (k / 7) * Math.PI * 2;
            const rad = w * (0.14 + (k % 2) * 0.06);
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(ang) * w * 0.18, cy + Math.sin(ang) * h * 0.18, rad, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.globalAlpha = 0.92;
        ctx2d.strokeStyle = pal.mossMain;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.24, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.flora;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.075, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.82, metalness: 0.02, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bayou_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_moss_primary) matByName.mat_moss_primary.color.set(p.mossMain);
        if (matByName.mat_moss_pale) matByName.mat_moss_pale.color.set(p.mossPale);
        if (matByName.mat_cypress_bark) matByName.mat_cypress_bark.color.set(p.bark);
        if (matByName.mat_plinth_peat) matByName.mat_plinth_peat.color.set(p.peat);
        if (matByName.mat_swamp_water) matByName.mat_swamp_water.color.set(p.water);
        if (matByName.mat_flora_accent) matByName.mat_flora_accent.color.set(p.flora);
        if (matByName.mat_swamp_reed) matByName.mat_swamp_reed.color.set(p.reed);
        if (matByName.mat_dew_glow) {
            matByName.mat_dew_glow.color.set(g);
            setDayEmissive(matByName.mat_dew_glow, g, 0.18);
            setNightEmissive(matByName.mat_dew_glow, g, 1.55);
        }
    });

    // 1. Stepped Miniature Swamp Plinth & Bayou Puddle
    const plinth = markNamedPart(makeMesh(
        'moss_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, L.smooth, 0.92)),
        matPeat
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const puddle = markNamedPart(makeMesh(
        'moss_water_puddle',
        makeRoundedBox(0.76 * S, 0.028 * S, 0.68 * S, 0.012 * S, 2, 2.6),
        matWater
    ));
    puddle.position.set(0.24 * S, L.plinthH - 0.004 * S, 0.08 * S);
    animGroup.add(puddle);

    mountSurfaceDecal('plinth_lichen_crest', plinth, matLichenDecal, [0.14 * S, 0.14 * S], {
        face: '+z', shape: 'circle', offsetUV: [-0.42 * S, 0], surfaceOffset: 0.0045, parent: animGroup
    });

    const stoneSpec = [
        ['moss_stone_a', 0.14 * S, [0.56 * S, L.plinthH + 0.02 * S, 0.36 * S], [1.3, 0.62, 1.05], 0.3],
        ['moss_stone_b', 0.11 * S, [-0.10 * S, L.plinthH + 0.015 * S, 0.42 * S], [1.15, 0.58, 0.95], -0.4],
        ['moss_stone_c', 0.13 * S, [0.48 * S, L.plinthH + 0.02 * S, -0.36 * S], [1.25, 0.65, 1.1], 0.7]
    ];
    for (const [sName, rStone, sPos, sScale, sRotY] of stoneSpec) {
        const sMesh = makeMesh(sName, makeSmoothBlob(rStone, {
            wSeg: 10, hSeg: 8, amp: 0.12, scaleX: sScale[0], scaleY: sScale[1], scaleZ: sScale[2]
        }), matPeat);
        sMesh.position.set(sPos[0], sPos[1], sPos[2]);
        sMesh.rotation.y = sRotY;
        animGroup.add(sMesh);
    }

    // 2. Gnarled Cypress Trunk, Buttress Roots & Cantilevered Bough
    const mainBoughPts = [
        [L.trunkX, L.plinthH - 0.04 * S, L.trunkZ],
        [L.trunkX - 0.04 * S, L.plinthH + 0.48 * S, L.trunkZ + 0.03 * S],
        [L.trunkX + 0.06 * S, L.boughY * 0.72, L.trunkZ + 0.02 * S],
        [-0.14 * S, L.boughY * 0.96, 0.01 * S],
        [0.24 * S, L.boughY * 1.01, 0.05 * S],
        [0.54 * S, L.boughY * 0.97, 0.03 * S],
        [L.boughSpanX, L.boughY + 0.12 * S, -0.02 * S]
    ];
    const mainBoughRadii = [
        L.rTrunkBase, L.rTrunkBase * 0.84, L.rTrunkBase * 0.68,
        L.rBoughMid * 1.12, L.rBoughMid, L.rBoughMid * 0.68, L.rBoughTip
    ];
    const mainBough = markNamedPart(makeMesh(
        'cypress_main_bough',
        makeTaperedTube(mainBoughPts, mainBoughRadii, 20, 10, { capEnds: true }),
        matBark
    ));
    animGroup.add(mainBough);

    const rearForkPts = [
        [-0.08 * S, L.boughY * 0.95, 0.0],
        [0.14 * S, L.boughY + 0.05 * S, -0.18 * S],
        [0.36 * S, L.boughY + 0.11 * S, -0.34 * S],
        [0.52 * S, L.boughY + 0.22 * S, -0.40 * S]
    ];
    const rearFork = markNamedPart(makeMesh(
        'cypress_rear_fork',
        makeTaperedTube(rearForkPts, [L.rBoughMid * 0.88, L.rBoughMid * 0.68, L.rBoughMid * 0.48, L.rBoughTip * 0.8], 12, 8, { capEnds: true }),
        matBark
    ));
    animGroup.add(rearFork);

    const rootAngles = [0.25, 1.75, 3.35, 4.95];
    for (const [ri, rAng] of rootAngles.entries()) {
        const dx = Math.cos(rAng);
        const dz = Math.sin(rAng);
        const rootPts = [
            [L.trunkX + dx * 0.04 * S, L.plinthH + 0.34 * S, L.trunkZ + dz * 0.04 * S],
            [L.trunkX + dx * 0.18 * S, L.plinthH + 0.12 * S, L.trunkZ + dz * 0.16 * S],
            [L.trunkX + dx * 0.28 * S, L.plinthH - 0.03 * S, L.trunkZ + dz * 0.25 * S]
        ];
        const rootMesh = makeMesh(
            `cypress_buttress_root_${ri + 1}`,
            makeTaperedTube(rootPts, [0.068 * S, 0.048 * S, 0.026 * S], 8, 7, { capEnds: true }),
            matBark
        );
        animGroup.add(rootMesh);
    }

    // 3. Upper Moss Saddle Cushions hugging the cypress bough
    const cushionSpecs = [
        ['moss_cushion_1', -0.14 * S, L.boughY * 0.97, 0.02 * S, 0.15 * S, [1.35, 0.72, 1.05], matMossMain],
        ['moss_cushion_2', 0.14 * S, L.boughY * 1.01, 0.05 * S, 0.17 * S, [1.45, 0.76, 1.12], matMossPale],
        ['moss_cushion_3', 0.44 * S, L.boughY * 0.99, 0.04 * S, 0.14 * S, [1.30, 0.72, 1.05], matMossMain],
        ['moss_cushion_4', 0.22 * S, L.boughY + 0.08 * S, -0.24 * S, 0.13 * S, [1.25, 0.70, 1.05], matMossPale]
    ];
    for (const [cName, cx, cy, cz, rCush, cScale, cMat] of cushionSpecs) {
        const cMesh = makeMesh(cName, makeSmoothBlob(rCush, {
            wSeg: 10, hSeg: 8, amp: 0.16, scaleX: cScale[0], scaleY: cScale[1], scaleZ: cScale[2]
        }), cMat);
        cMesh.position.set(cx, cy, cz);
        animGroup.add(cMesh);
    }

    // 4. Layer 1: Two Hero Skinned Swaying Spanish Moss Curtains
    const heroDrapes = [
        {
            name: 'canopy_moss_hero_a', prefix: 'canopy_moss_a',
            ax: 0.10 * S, ay: L.boughY * 0.98, az: 0.07 * S,
            drop: L.maxDrapeDrop * 1.04, swayX: 0.055 * S, swayZ: 0.045 * S,
            rTop: 0.072 * S, rMid: 0.054 * S, rTip: 0.014 * S, mat: matMossMain, swayHz: 0.42
        },
        {
            name: 'canopy_moss_hero_b', prefix: 'canopy_moss_b',
            ax: 0.42 * S, ay: L.boughY * 0.96, az: 0.04 * S,
            drop: L.maxDrapeDrop * 0.92, swayX: -0.05 * S, swayZ: 0.04 * S,
            rTop: 0.064 * S, rMid: 0.046 * S, rTip: 0.012 * S, mat: matMossPale, swayHz: 0.48
        }
    ];
    for (const hd of heroDrapes) {
        const pts = [
            [hd.ax, hd.ay + 0.03 * S, hd.az],
            [hd.ax + hd.swayX * 0.4, hd.ay - hd.drop * 0.25, hd.az + hd.swayZ * 0.5],
            [hd.ax - hd.swayX * 0.5, hd.ay - hd.drop * 0.55, hd.az - hd.swayZ * 0.4],
            [hd.ax + hd.swayX * 0.7, hd.ay - hd.drop * 0.82, hd.az + hd.swayZ * 0.6],
            [hd.ax + hd.swayX * 0.35, hd.ay - hd.drop, hd.az + hd.swayZ * 0.2]
        ];
        const radii = [hd.rTop, hd.rTop * 0.92, hd.rMid, hd.rMid * 0.68, hd.rTip];
        const skinned = makeSkinnedTube(hd.name, pts, radii, hd.mat, {
            boneCount: 3, bonePrefix: hd.prefix, parent: animGroup, pinRoot: true,
            tubularSeg: 14, radialSeg: 8, profile: 'ribbon', aspect: 1.48, normalHint: [0, 0, 1]
        });
        markNamedPart(skinned.mesh);
        if (skinned.bones[0]) {
            registerJoint(skinned.bones[0], {
                role: 'foliage_sway', kind: 'skinned_bone', order: 'XYZ',
                axes: ['x', 'z'], limitsDeg: { x: [-16, 16], z: [-16, 16] },
                idleMotion: { swayAmpDeg: 5.5, swayHz: hd.swayHz }
            });
        }
    }

    // 5. Layer 2: Multi-Depth Static Sculpted Spanish Moss Tendrils (Density-Driven)
    const strandPool = [
        // Tier 1 (always present: 6 strands across front, mid, rear)
        [-0.22 * S, L.boughY * 0.91, 0.04 * S, 0.78, 0.048, 0],
        [-0.04 * S, L.boughY * 0.97, -0.04 * S, 0.92, 0.052, 1],
        [0.26 * S, L.boughY * 1.00, 0.09 * S, 0.86, 0.046, 0],
        [0.58 * S, L.boughY * 0.97, 0.02 * S, 0.72, 0.040, 1],
        [0.16 * S, L.boughY + 0.04 * S, -0.20 * S, 0.88, 0.048, 0],
        [0.38 * S, L.boughY + 0.10 * S, -0.34 * S, 0.76, 0.042, 1],
        // Tier 2 (curtainDensity >= 2: +4 strands)
        [-0.32 * S, L.boughY * 0.82, 0.06 * S, 0.64, 0.040, 1],
        [0.04 * S, L.boughY * 0.99, 0.11 * S, 0.80, 0.042, 0],
        [0.34 * S, L.boughY * 0.99, -0.05 * S, 0.94, 0.046, 1],
        [0.28 * S, L.boughY + 0.08 * S, -0.28 * S, 0.84, 0.044, 0],
        // Tier 3 (curtainDensity >= 3: +4 strands)
        [-0.14 * S, L.boughY * 0.95, -0.07 * S, 0.86, 0.042, 1],
        [0.18 * S, L.boughY * 1.01, -0.02 * S, 0.98, 0.048, 0],
        [0.48 * S, L.boughY * 0.98, 0.08 * S, 0.78, 0.038, 1],
        [0.46 * S, L.boughY + 0.16 * S, -0.38 * S, 0.68, 0.036, 0]
    ];
    const activeStrandCount = curtainDensity === 1 ? 6 : curtainDensity === 2 ? 10 : 14;
    for (let i = 0; i < activeStrandCount; i++) {
        const [sx, sy, sz, lenFactor, rBaseRaw, palFlag] = strandPool[i];
        const dropH = Math.min(sy - L.plinthH - 0.16 * S, L.maxDrapeDrop * lenFactor);
        const rBase = rBaseRaw * S;
        const wx1 = (rand() - 0.5) * 0.075 * S;
        const wz1 = (rand() - 0.5) * 0.065 * S;
        const wx2 = -wx1 * 0.85 + (rand() - 0.5) * 0.04 * S;
        const wz2 = -wz1 * 0.75 + (rand() - 0.5) * 0.04 * S;
        const pts = [
            [sx, sy + 0.025 * S, sz],
            [sx + wx1, sy - dropH * 0.32, sz + wz1],
            [sx + wx2, sy - dropH * 0.66, sz + wz2],
            [sx + wx1 * 0.65, sy - dropH, sz + wz1 * 0.5]
        ];
        const strandGeo = makeTaperedTube(
            pts,
            [rBase, rBase * 0.86, rBase * 0.58, 0.011 * S],
            10, 7,
            { profile: 'ribbon', aspect: 1.38, capEnds: true, normalHint: [0, 0, 1] }
        );
        const strandMesh = makeMesh(`moss_tendril_${i + 1}`, strandGeo, palFlag === 0 ? matMossMain : matMossPale);
        animGroup.add(strandMesh);

        if (i % 2 === 0) {
            const tuftGeo = makeSmoothBlob(rBase * 1.18, {
                wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 0.95, scaleY: 1.35, scaleZ: 0.88
            });
            const tuft = makeMesh(`moss_beard_tuft_${i + 1}`, tuftGeo, palFlag === 0 ? matMossPale : matMossMain);
            tuft.position.set(sx + wx1 * 0.7, sy - dropH * 0.36, sz + wz1 * 0.7);
            animGroup.add(tuft);
        }
    }

    // 6. Optional Swamp Flora: Shelf Mushrooms, Epiphyte Rosette & Marsh Reeds
    if (hasSwampFlora) {
        const capProfile = [
            [0, 0],
            [0.055 * S, 0.008 * S],
            [0.095 * S, 0.024 * S],
            [0.088 * S, 0.046 * S],
            [0.042 * S, 0.056 * S],
            [0, 0.058 * S]
        ];
        const shroomGeo = makeLatheProfile(capProfile, 12);
        const shroomSpecs = [
            ['swamp_shroom_1', L.trunkX + 0.11 * S, L.plinthH + 0.42 * S, L.trunkZ + 0.08 * S, 1.05, 0.14],
            ['swamp_shroom_2', L.trunkX + 0.09 * S, L.plinthH + 0.54 * S, L.trunkZ - 0.09 * S, 0.86, -0.16],
            ['swamp_shroom_3', L.trunkX - 0.10 * S, L.plinthH + 0.30 * S, L.trunkZ + 0.06 * S, 0.78, 0.18]
        ];
        for (const [mName, mx, my, mz, mScale, mTilt] of shroomSpecs) {
            const mMesh = makeMesh(mName, shroomGeo, matFlora);
            mMesh.position.set(mx, my, mz);
            mMesh.scale.set(mScale, mScale, mScale);
            mMesh.rotation.z = mTilt;
            animGroup.add(mMesh);
        }
        shroomGeo.dispose();

        // Epiphyte bromeliad rosette in the upper bough fork
        for (let b = 0; b < 5; b++) {
            const ang = (b / 5) * Math.PI * 2 + 0.3;
            const bx = -0.10 * S, by = L.boughY * 0.99, bz = -0.02 * S;
            const leafPts = [
                [bx, by - 0.02 * S, bz],
                [bx + Math.cos(ang) * 0.09 * S, by + 0.11 * S, bz + Math.sin(ang) * 0.09 * S],
                [bx + Math.cos(ang) * 0.17 * S, by + 0.07 * S, bz + Math.sin(ang) * 0.17 * S]
            ];
            const leafMesh = makeMesh(
                `epiphyte_leaf_${b + 1}`,
                makeTaperedTube(leafPts, [0.024 * S, 0.020 * S, 0.006 * S], 6, 5, { profile: 'ribbon', aspect: 1.8, capEnds: true }),
                b % 2 === 0 ? matReed : matFlora
            );
            animGroup.add(leafMesh);
        }

        // Grounded marsh reed clumps clamped inside plinth footprint
        const reedClumps = [
            [0.58 * S, -0.12 * S],
            [-0.58 * S, 0.36 * S]
        ];
        for (const [ci, [rx, rz]] of reedClumps.entries()) {
            for (let k = 0; k < 3; k++) {
                const a = (k / 3) * Math.PI * 2 + ci * 0.9;
                const hReed = (0.36 + k * 0.09) * S;
                const rPts = [
                    [rx + Math.cos(a) * 0.02 * S, L.plinthH - 0.03 * S, rz + Math.sin(a) * 0.02 * S],
                    [rx + Math.cos(a) * 0.05 * S, L.plinthH + hReed * 0.55, rz + Math.sin(a) * 0.05 * S],
                    [rx + Math.cos(a) * 0.10 * S, L.plinthH + hReed, rz + Math.sin(a) * 0.10 * S]
                ];
                const reedMesh = makeMesh(
                    `marsh_reed_${ci + 1}_${k + 1}`,
                    makeTaperedTube(rPts, [0.018 * S, 0.013 * S, 0.004 * S], 6, 5, { capEnds: true }),
                    matReed
                );
                animGroup.add(reedMesh);
            }
        }
    }

    // 7. Localized Dewdrop / Firefly Spore Pearls (<= 5% surface area, embedded in moss knots)
    const dewGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 1.25 });
    const dewPositions = [
        [0.10 * S, L.boughY * 0.94, 0.11 * S],
        [0.42 * S, L.boughY * 0.92, 0.08 * S],
        [-0.14 * S, L.boughY * 0.91, 0.07 * S],
        [0.24 * S, L.boughY + 0.02 * S, -0.22 * S],
        [0.02 * S, L.boughY * 0.88, -0.05 * S]
    ];
    for (const [di, dp] of dewPositions.entries()) {
        const dew = makeMesh(`bayou_dew_pearl_${di + 1}`, dewGeo, matDewGlow, false);
        dew.position.set(dp[0], dp[1], dp[2]);
        animGroup.add(dew);
    }
    dewGeo.dispose();

    // 8. Standard #15 Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0.15 * S, L.plinthH, L.plinthD * 0.46], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0.16 * S, L.boughY + 0.14 * S, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_spanish_moss_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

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