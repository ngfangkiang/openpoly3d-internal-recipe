// Asset: sea_anemone | Pack: underwater | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi reef sea anemone on a porous coral-stone base with multi-tier tentacles & bioluminescent tips.
// Archetype: nature_structure (#15) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'sea_anemone',
    name: 'Sea Anemone',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['underwater_reef', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['underwater', 'reef', 'coral', 'anemone', 'ocean', 'marine', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coral_peach', options: ['coral_peach', 'abyssal_violet', 'emerald_lagoon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tentacleSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 },
        tentacleTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasCompanionCluster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coral Peach Bloom', values: { colorway: 'coral_peach', accentColor: '', tentacleSpread: 1.0, tentacleTiers: 3, hasCompanionCluster: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tidepool Polyp', values: { colorway: 'coral_peach', accentColor: '', tentacleSpread: 0.8, tentacleTiers: 2, hasCompanionCluster: false, nightMode: false, scale: 0.75 } },
        grand_max: { label: 'Giant Lagoon Colony', values: { colorway: 'emerald_lagoon', accentColor: '', tentacleSpread: 1.25, tentacleTiers: 3, hasCompanionCluster: true, nightMode: false, scale: 1.3 } },
        night_or_state: { label: 'Abyssal Biolume', values: { colorway: 'abyssal_violet', accentColor: '#00E5FF', tentacleSpread: 1.1, tentacleTiers: 3, hasCompanionCluster: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Two-Tier Reef', values: { colorway: 'emerald_lagoon', accentColor: '#FF9E2C', tentacleSpread: 1.2, tentacleTiers: 2, hasCompanionCluster: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['brain_coral_mound', 'clownfish_companion', 'giant_clam_pearl', 'kelp_forest_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeImplicitBlob,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coral_peach', 'abyssal_violet', 'emerald_lagoon'], 'coral_peach');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tentacleSpread = clamp(options.tentacleSpread, 0.75, 1.3, 1.0);
    const tentacleTiers = clampInt(options.tentacleTiers, 2, 3, 3);
    const hasCompanionCluster = options.hasCompanionCluster !== undefined ? Boolean(options.hasCompanionCluster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.35, 1.0);

    setAppliedOptions({ colorway, accentColor, tentacleSpread, tentacleTiers, hasCompanionCluster, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        coral_peach: {
            rock: '#6C737E', sand: '#8D867C', column: '#D85E6B', tentacle: '#F48A7E',
            oral: '#E8B87D', coral: '#E07A5F', tipGlow: '#FFE17D', pearl: '#FFF3E0'
        },
        abyssal_violet: {
            rock: '#4E5468', sand: '#666B7D', column: '#5D4098', tentacle: '#9B6CE8',
            oral: '#46B3C4', coral: '#B84A8C', tipGlow: '#00E5FF', pearl: '#E0F7FA'
        },
        emerald_lagoon: {
            rock: '#5D6E6B', sand: '#7D8B80', column: '#2D8A7B', tentacle: '#5CC9A7',
            oral: '#F0C774', coral: '#F29966', tipGlow: '#A8FF60', pearl: '#F1F8E9'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.coral_peach;
    const tipHex = resolveHex(accentColor, pal.tipGlow);

    const L = strictLayout({
        S,
        rockTopY: 0.22 * S,
        pivotY: 0.19 * S,
        colH: 0.26 * S,
        rPedal: 0.19 * S,
        rWaist: 0.145 * S,
        rCalyx: 0.205 * S,
        rOral: 0.165 * S,
        oralLocalY: 0.245 * S,
        spread: tentacleSpread,
        tiers: tentacleTiers,
        hasCluster: hasCompanionCluster ? 1 : 0,
        rTentBase: 0.028 * S,
        rTentTip: 0.016 * S,
        rBabyCol: 0.072 * S,
        babyH: 0.11 * S
    });

    const matRock = makeMat('mat_reef_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.89, metalness: 0.02,
        microKind: roleProfile.primaryMicroKind || 'stone', weathering: 'subtle'
    });
    const matSand = makeMat('mat_reef_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matColumn = makeMat('mat_anemone_column', 'organic_skin', {
        color: pal.column, roughness: 0.44, metalness: 0.04,
        clearcoat: 0.24, clearcoatRoughness: 0.36, aoMode: 'warm'
    });
    const matTentacle = makeMat('mat_anemone_tentacle', 'organic_skin', {
        color: pal.tentacle, roughness: 0.34, metalness: 0.04,
        clearcoat: 0.36, clearcoatRoughness: 0.26, aoMode: 'warm'
    });
    const matOral = makeMat('mat_anemone_oral', 'secondary_trim', {
        color: pal.oral, roughness: 0.38, metalness: 0.06, aoMode: 'warm'
    });
    const matCoral = makeMat('mat_coral_accent', 'secondary_trim', {
        color: pal.coral, roughness: 0.68, metalness: 0.04, microKind: 'stone'
    });
    const matPearl = makeMat('mat_shell_pearl', 'glass_clear', {
        color: pal.pearl, roughness: 0.14, metalness: 0.18
    });
    const matTipGlow = makeMat('mat_anemone_tip_glow', 'emissive_core', {
        color: tipHex, roughness: 0.14, metalness: 0.08,
        emissive: tipHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: tipHex, dayEmissiveIntensity: 0.24,
        nightEmissive: tipHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matTipGlow, { pulseHz: 0.65, pulseAmpRange: [0.84, 1.16] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coral_peach;
        const g = rHex(applied.accentColor, p.tipGlow);
        if (matByName.mat_reef_rock) matByName.mat_reef_rock.color.set(p.rock);
        if (matByName.mat_reef_sand) matByName.mat_reef_sand.color.set(p.sand);
        if (matByName.mat_anemone_column) matByName.mat_anemone_column.color.set(p.column);
        if (matByName.mat_anemone_tentacle) matByName.mat_anemone_tentacle.color.set(p.tentacle);
        if (matByName.mat_anemone_oral) matByName.mat_anemone_oral.color.set(p.oral);
        if (matByName.mat_coral_accent) matByName.mat_coral_accent.color.set(p.coral);
        if (matByName.mat_shell_pearl) matByName.mat_shell_pearl.color.set(p.pearl);
        if (matByName.mat_anemone_tip_glow) {
            matByName.mat_anemone_tip_glow.color.set(g);
            setDayEmissive(matByName.mat_anemone_tip_glow, g, 0.24);
            setNightEmissive(matByName.mat_anemone_tip_glow, g, 1.55);
        }
    });

    const reefRockGeo = makeImplicitBlob([
        { op: 'add', x: 0, y: 0.12 * S, z: 0, rx: 0.34 * S, ry: 0.14 * S, rz: 0.31 * S },
        { op: 'add', x: 0.22 * S, y: 0.10 * S, z: 0.12 * S, rx: 0.19 * S, ry: 0.11 * S, rz: 0.18 * S },
        { op: 'add', x: -0.23 * S, y: 0.11 * S, z: -0.10 * S, rx: 0.21 * S, ry: 0.12 * S, rz: 0.19 * S },
        { op: 'add', x: -0.11 * S, y: 0.09 * S, z: 0.20 * S, rx: 0.16 * S, ry: 0.09 * S, rz: 0.15 * S },
        { op: 'add', x: 0.14 * S, y: 0.09 * S, z: -0.19 * S, rx: 0.17 * S, ry: 0.10 * S, rz: 0.16 * S },
        { op: 'sub', x: 0.06 * S, y: 0.13 * S, z: 0.30 * S, r: 0.075 * S },
        { op: 'sub', x: -0.29 * S, y: 0.15 * S, z: 0.09 * S, r: 0.065 * S },
        { op: 'sub', x: 0.25 * S, y: 0.14 * S, z: -0.22 * S, r: 0.065 * S }
    ], { resolution: 18, blend: 0.09 * S, noiseAmp: 0.022 * S, noiseFreq: 3.4, creaseAO: 0.35, seed: 41 });
    const reefRock = markNamedPart(makeMesh('reef_rock_base', reefRockGeo, matRock));
    animGroup.add(reefRock);

    const cobbleGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.05, seed: 12 });
    const cobbleCoords = [
        [0.32 * S, 0.055 * S, -0.06 * S, 0.4, 1.0],
        [-0.31 * S, 0.055 * S, 0.14 * S, 1.9, 0.88],
        [0.04 * S, 0.052 * S, -0.29 * S, 2.6, 0.92],
        [-0.14 * S, 0.052 * S, 0.28 * S, 0.9, 0.82]
    ];
    for (const [ci, [cx, cy, cz, cry, csc]] of cobbleCoords.entries()) {
        const cob = makeMesh(`reef_cobble_${ci + 1}`, cobbleGeo, matSand);
        cob.position.set(cx, cy, cz);
        cob.rotation.set((rand() - 0.5) * 0.12, cry, (rand() - 0.5) * 0.12);
        cob.scale.setScalar(csc);
        animGroup.add(cob);
    }
    cobbleGeo.dispose();

    const barnacleGeo = makeLatheProfile([
        [0, 0],
        [0.042 * S, 0],
        [0.036 * S, 0.018 * S],
        [0.026 * S, 0.042 * S],
        [0.019 * S, 0.046 * S],
        [0.013 * S, 0.034 * S],
        [0, 0.030 * S]
    ], 10);
    const barnacleSpots = [
        [-0.21 * S, 0.145 * S, 0.17 * S, 0.25, 0.3, -0.35, 1.0],
        [-0.15 * S, 0.155 * S, 0.22 * S, 0.32, 1.1, -0.18, 0.78],
        [0.24 * S, 0.135 * S, -0.14 * S, -0.22, -0.8, 0.34, 0.9]
    ];
    for (const [bi, [bx, by, bz, rx, ry, rz, bsc]] of barnacleSpots.entries()) {
        const barn = makeMesh(`reef_barnacle_${bi + 1}`, barnacleGeo, matSand);
        barn.position.set(bx, by, bz);
        barn.rotation.set(rx, ry, rz);
        barn.scale.setScalar(bsc);
        animGroup.add(barn);
    }
    barnacleGeo.dispose();

    const canopyPivot = mountPivotAtLocal('canopy_crown_pivot', animGroup, [0, L.pivotY, 0], {
        role: 'foliage_sway',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-12, 12], z: [-12, 12] },
        idleMotion: { swayAmpDeg: 4.5, swayHz: 0.55 }
    });

    const colGeo = makeLatheProfile([
        [0, 0],
        [L.rPedal * 0.96, 0],
        [L.rPedal, 0.025 * S],
        [L.rWaist * 1.05, 0.075 * S],
        [L.rWaist, 0.135 * S],
        [L.rCalyx * 0.94, 0.195 * S],
        [L.rCalyx, 0.235 * S],
        [L.rOral * 1.05, 0.262 * S],
        [L.rOral * 0.72, 0.246 * S],
        [0, 0.236 * S]
    ], 20);
    const columnMesh = markNamedPart(makeMesh('anemone_column_body', colGeo, matColumn));
    canopyPivot.add(columnMesh);

    const ridgeGeo = makeSmoothBlob(0.024 * S, { wSeg: 7, hSeg: 6, amp: 0.08, scaleX: 0.82, scaleY: 2.35, scaleZ: 0.78, seed: 7 });
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + 0.18;
        const rRib = L.rWaist * 0.96;
        const rib = makeMesh(`anemone_column_rib_${i + 1}`, ridgeGeo, matColumn);
        rib.position.set(Math.cos(ang) * rRib, 0.135 * S, Math.sin(ang) * rRib);
        rib.rotation.y = -ang;
        canopyPivot.add(rib);
    }
    ridgeGeo.dispose();

    const oralDiscGeo = makeLatheProfile([
        [0, 0],
        [L.rOral * 0.92, 0],
        [L.rOral * 0.96, 0.016 * S],
        [L.rOral * 0.66, 0.024 * S],
        [0.048 * S, 0.028 * S],
        [0.032 * S, 0.016 * S],
        [0, 0.014 * S]
    ], 18);
    const oralDiscMesh = markNamedPart(makeMesh('anemone_oral_disc', oralDiscGeo, matOral));
    oralDiscMesh.position.set(0, L.oralLocalY - 0.008 * S, 0);
    canopyPivot.add(oralDiscMesh);

    const oralDecalMat = makeCanvasDecal('mat_anemone_oral_pattern', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.08, cx, cy, rad);
        grad.addColorStop(0, '#FFF6E5');
        grad.addColorStop(0.38, pal.oral);
        grad.addColorStop(0.85, pal.column);
        grad.addColorStop(1, pal.column);
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx2d.lineWidth = w * 0.016;
        for (let k = 0; k < 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * rad * 0.22, cy + Math.sin(a) * rad * 0.22);
            ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
            ctx2d.stroke();
        }
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.05, clipCircle: true });
    mountSurfaceDecal('anemone_oral_pattern', oralDiscMesh, oralDecalMat, [L.rOral * 1.48, L.rOral * 1.48], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: canopyPivot
    });

    const mouthPearl = markNamedPart(makeMesh(
        'anemone_oral_pearl',
        makeSmoothBlob(0.028 * S, { wSeg: 9, hSeg: 7, amp: 0.04, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0 }),
        matTipGlow
    ));
    mouthPearl.position.set(0, L.oralLocalY + 0.015 * S, 0);
    canopyPivot.add(mouthPearl);

    const tipBulbGeo = makeSmoothBlob(L.rTentTip, { wSeg: 7, hSeg: 5, amp: 0.06, scaleX: 1.0, scaleY: 1.24, scaleZ: 1.0, seed: 19 });
    const tierConfigs = [
        { name: 'inner', count: 8, rRing: L.rOral * 0.56, yBase: L.oralLocalY - 0.006 * S, len: 0.26 * S, flare: 0.14 * S * L.spread, lift: 0.23 * S, rBase: L.rTentBase * 0.92, phase: 0.0 },
        { name: 'mid', count: 12, rRing: L.rOral * 0.86, yBase: L.oralLocalY - 0.012 * S, len: 0.30 * S, flare: 0.25 * S * L.spread, lift: 0.19 * S, rBase: L.rTentBase * 1.0, phase: 0.26 }
    ];
    if (L.tiers >= 3) {
        tierConfigs.push({
            name: 'outer', count: 14, rRing: L.rCalyx * 0.90, yBase: L.oralLocalY - 0.024 * S,
            len: 0.26 * S, flare: 0.31 * S * L.spread, lift: 0.10 * S, rBase: L.rTentBase * 0.88, phase: 0.14
        });
    }

    for (const tc of tierConfigs) {
        for (let i = 0; i < tc.count; i++) {
            const jitterAng = (rand() - 0.5) * 0.14;
            const ang = (i / tc.count) * Math.PI * 2 + tc.phase + jitterAng;
            const ca = Math.cos(ang), sa = Math.sin(ang);
            const swirl = (rand() - 0.5) * 0.045 * S;
            const lenVar = 0.88 + rand() * 0.24;
            const p0 = [ca * tc.rRing, tc.yBase - 0.015 * S, sa * tc.rRing];
            const p1 = [
                ca * (tc.rRing + tc.flare * 0.28 * lenVar) - sa * swirl * 0.4,
                tc.yBase + tc.lift * 0.45 * lenVar,
                sa * (tc.rRing + tc.flare * 0.28 * lenVar) + ca * swirl * 0.4
            ];
            const p2 = [
                ca * (tc.rRing + tc.flare * 0.72 * lenVar) - sa * swirl,
                tc.yBase + tc.lift * 0.88 * lenVar,
                sa * (tc.rRing + tc.flare * 0.72 * lenVar) + ca * swirl
            ];
            const p3 = [
                ca * (tc.rRing + tc.flare * 1.02 * lenVar) - sa * swirl * 1.2,
                tc.yBase + tc.lift * 1.04 * lenVar - (tc.name === 'outer' ? 0.03 * S : 0),
                sa * (tc.rRing + tc.flare * 1.02 * lenVar) + ca * swirl * 1.2
            ];
            const tGeo = makeTaperedTube(
                [p0, p1, p2, p3],
                [tc.rBase, tc.rBase * 0.76, tc.rBase * 0.54, tc.rBase * 0.42],
                10, 7, { capEnds: true }
            );
            const tMesh = makeMesh(`tentacle_${tc.name}_${i + 1}`, tGeo, matTentacle);
            canopyPivot.add(tMesh);

            const tip = makeMesh(`tentacle_tip_${tc.name}_${i + 1}`, tipBulbGeo, matTipGlow);
            tip.position.set(p3[0], p3[1], p3[2]);
            const tipScale = tc.name === 'outer' ? 0.86 : 1.0;
            tip.scale.setScalar(tipScale);
            canopyPivot.add(tip);
        }
    }
    tipBulbGeo.dispose();

    if (hasCompanionCluster) {
        const babyX = 0.23 * S, babyY = 0.145 * S, babyZ = 0.14 * S;
        const babyCol = markNamedPart(makeMesh(
            'baby_anemone_column',
            makeLatheProfile([
                [0, 0],
                [L.rBabyCol * 1.05, 0],
                [L.rBabyCol * 0.82, L.babyH * 0.48],
                [L.rBabyCol * 1.08, L.babyH * 0.92],
                [L.rBabyCol * 0.65, L.babyH],
                [0, L.babyH * 0.92]
            ], 12),
            matColumn
        ));
        babyCol.position.set(babyX, babyY, babyZ);
        babyCol.rotation.set(0.14, 0, -0.18);
        animGroup.add(babyCol);

        const miniTipGeo = makeSmoothBlob(0.0095 * S, { wSeg: 6, hSeg: 5, amp: 0.05 });
        for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2 + 0.3;
            const ca = Math.cos(a), sa = Math.sin(a);
            const bp0 = [babyX + ca * 0.042 * S, babyY + L.babyH * 0.84, babyZ + sa * 0.042 * S];
            const bp1 = [babyX + ca * 0.088 * S, babyY + L.babyH * 1.45, babyZ + sa * 0.088 * S];
            const bp2 = [babyX + ca * 0.115 * S, babyY + L.babyH * 1.72, babyZ + sa * 0.115 * S];
            const btMesh = makeMesh(
                `baby_tentacle_${k + 1}`,
                makeTaperedTube([bp0, bp1, bp2], [0.013 * S, 0.0095 * S, 0.007 * S], 7, 6, { capEnds: true }),
                matTentacle
            );
            const bTip = makeMesh(`baby_tentacle_tip_${k + 1}`, miniTipGeo, matTipGlow);
            bTip.position.set(bp2[0], bp2[1], bp2[2]);
            animGroup.add(btMesh, bTip);
        }
        miniTipGeo.dispose();

        const coralRoot = [-0.25 * S, 0.15 * S, -0.11 * S];
        const coralBranches = [
            [coralRoot, [-0.29 * S, 0.29 * S, -0.13 * S], [-0.34 * S, 0.41 * S, -0.11 * S]],
            [[-0.27 * S, 0.23 * S, -0.12 * S], [-0.21 * S, 0.34 * S, -0.18 * S], [-0.19 * S, 0.42 * S, -0.22 * S]],
            [[-0.28 * S, 0.21 * S, -0.11 * S], [-0.35 * S, 0.28 * S, -0.04 * S], [-0.39 * S, 0.34 * S, -0.02 * S]]
        ];
        for (const [ci, pts] of coralBranches.entries()) {
            const cMesh = markNamedPart(makeMesh(
                `reef_staghorn_coral_${ci + 1}`,
                makeTaperedTube(pts, [0.032 * S, 0.023 * S, 0.016 * S], 9, 7, { capEnds: true }),
                matCoral
            ));
            animGroup.add(cMesh);
        }

        const shell = markNamedPart(makeMesh(
            'reef_spiral_shell',
            makeLatheProfile([
                [0, 0],
                [0.038 * S, 0.012 * S],
                [0.044 * S, 0.032 * S],
                [0.030 * S, 0.062 * S],
                [0.016 * S, 0.092 * S],
                [0, 0.112 * S]
            ], 12),
            matPearl
        ));
        shell.position.set(0.11 * S, 0.13 * S, 0.25 * S);
        shell.rotation.set(1.18, 0.55, -0.42);
        animGroup.add(shell);
    }

    addSocket('tile_center', animGroup, [0, L.pivotY + L.oralLocalY + 0.04 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'pickup', 'prop_small']
    });
    addSocket('familiar_perch', canopyPivot, [0.05 * S, L.oralLocalY + 0.16 * S, 0.06 * S], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addAutoCollider(reefRock, { name: 'col_reef_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(canopyPivot, { name: 'col_anemone_crown', type: 'sphere', parentNode: canopyPivot, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}