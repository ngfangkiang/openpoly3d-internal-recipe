// Asset: petrified_wood_trunk | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Diorama-grade fossilized trunk with flared roots, concentric agate growth rings, bark ridges, crystal vugs, and desert scrub.

export const meta = {
    id: 'petrified_wood_trunk',
    name: 'Petrified Wood Trunk',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['natural_cover', 'mineral_harvest', 'diorama_focal', 'night_bioluminescence'],
    sceneTags: ['petrified_wood', 'fossil', 'trunk', 'desert', 'agate', 'crystal', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arizona_jasper', options: ['arizona_jasper', 'obsidian_amethyst', 'opal_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkLength: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.4, step: 0.2 },
        hasCrystalClusters: { type: 'boolean', group: 'structure', default: true },
        hasSplitLogAndFlora: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arizona Jasper Log', values: { colorway: 'arizona_jasper', accentColor: '', trunkLength: 2.8, hasCrystalClusters: true, hasSplitLogAndFlora: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Fossil Stub', values: { colorway: 'opal_ochre', accentColor: '', trunkLength: 2.2, hasCrystalClusters: false, hasSplitLogAndFlora: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ancient Amethyst Giant', values: { colorway: 'obsidian_amethyst', accentColor: '', trunkLength: 3.4, hasCrystalClusters: true, hasSplitLogAndFlora: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Geode Trunk', values: { colorway: 'obsidian_amethyst', accentColor: '#00E5FF', trunkLength: 2.6, hasCrystalClusters: true, hasSplitLogAndFlora: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Split Ochre Driftwood', values: { colorway: 'opal_ochre', accentColor: '#FF9E2C', trunkLength: 3.0, hasCrystalClusters: false, hasSplitLogAndFlora: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['desert_sandstone_arch', 'amethyst_geode_boulder', 'desert_agave_cluster', 'fossil_ribcage_ruin'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arizona_jasper', 'obsidian_amethyst', 'opal_ochre'], 'arizona_jasper');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkLength = clamp(options.trunkLength, 2.2, 3.4, 2.8);
    const hasCrystalClusters = options.hasCrystalClusters !== undefined ? Boolean(options.hasCrystalClusters) : true;
    const hasSplitLogAndFlora = options.hasSplitLogAndFlora !== undefined ? Boolean(options.hasSplitLogAndFlora) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkLength, hasCrystalClusters, hasSplitLogAndFlora, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        arizona_jasper: {
            sand: '#D9AE7E', strata: '#B87854', bark: '#73584C', innerWood: '#A85844',
            agate: '#D87D56', ringDark: '#5A2B24', ringMid: '#C96846', ringCore: '#F3D7A8',
            crystal: '#FF8A3D', flora: '#4D8B55', amber: '#E59B2C'
        },
        obsidian_amethyst: {
            sand: '#A69588', strata: '#756868', bark: '#46434E', innerWood: '#5E4B68',
            agate: '#8C6EA8', ringDark: '#2E233A', ringMid: '#7B5A9E', ringCore: '#E6D4F8',
            crystal: '#B85CFF', flora: '#3E7A65', amber: '#52D1E8'
        },
        opal_ochre: {
            sand: '#E2C285', strata: '#C49A62', bark: '#826C52', innerWood: '#B58958',
            agate: '#DEC28B', ringDark: '#634A2E', ringMid: '#C79B59', ringCore: '#FFF3D4',
            crystal: '#48D4C2', flora: '#609648', amber: '#F2AE30'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arizona_jasper;
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const L = strictLayout({
        S,
        plinthW: (trunkLength + 1.28) * S,
        plinthH: 0.24 * S,
        plinthD: 2.16 * S,
        mainLen: trunkLength * 0.76 * S,
        rTrunk: 0.44 * S,
        rRoot: 0.64 * S,
        rCut: 0.40 * S,
        splitLen: 0.62 * S,
        rSplit: 0.36 * S,
        trunkTopY: (0.24 + 0.44 * 1.72) * S,
        hasCrystalClusters,
        hasSplitLogAndFlora
    });

    const matSand = makeMat('mat_petrified_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStrata = makeMat('mat_petrified_strata', 'stone_mineral', {
        color: pal.strata, roughness: 0.86, metalness: 0.03, microKind: 'stone'
    });
    const matBark = makeMat('mat_petrified_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.80, metalness: 0.04, microKind: 'bark'
    });
    const matInner = makeMat('mat_petrified_inner', 'stone_mineral', {
        color: pal.innerWood, roughness: 0.54, metalness: 0.06, microKind: 'stone'
    });
    const matAgate = makeMat('mat_petrified_agate', 'secondary_trim', {
        color: pal.agate, roughness: 0.24, metalness: 0.10, clearcoat: 0.35, clearcoatRoughness: 0.18
    });
    const matCrystal = makeMat('mat_petrified_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.12, metalness: 0.18, hdrMetalness: 0.38,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.16,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matFlora = makeMat('mat_petrified_flora', 'primary_surface', {
        color: pal.flora, roughness: 0.70, metalness: 0.02
    });
    const matAmber = makeMat('mat_petrified_amber', 'secondary_trim', {
        color: pal.amber, roughness: 0.16, metalness: 0.12, clearcoat: 0.5, clearcoatRoughness: 0.12
    });

    const ringDecalMat = makeCanvasDecal('mat_petrified_rings_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, maxR = w * 0.48;
        const grad = ctx2d.createRadialGradient(cx, cy, maxR * 0.04, cx, cy, maxR);
        grad.addColorStop(0.0, pal.ringCore);
        grad.addColorStop(0.32, pal.agate);
        grad.addColorStop(0.68, pal.ringMid);
        grad.addColorStop(0.90, pal.ringDark);
        grad.addColorStop(1.0, pal.bark);
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, maxR, 0, Math.PI * 2);
        ctx2d.fill();

        for (let r = 1; r <= 11; r++) {
            const frac = r / 11.5;
            ctx2d.strokeStyle = r % 3 === 0 ? pal.ringCore : (r % 2 === 0 ? pal.ringDark : pal.ringMid);
            ctx2d.lineWidth = (r % 3 === 0 ? 5 : 3) * (w / 512);
            ctx2d.globalAlpha = 0.65;
            ctx2d.beginPath();
            for (let a = 0; a <= 48; a++) {
                const ang = (a / 48) * Math.PI * 2;
                const wobble = 1 + 0.045 * Math.sin(ang * 3 + r * 0.9) + 0.025 * Math.cos(ang * 5 - r * 0.6);
                const px = cx + Math.cos(ang) * maxR * frac * wobble;
                const py = cy + Math.sin(ang) * maxR * frac * wobble;
                if (a === 0) ctx2d.moveTo(px, py);
                else ctx2d.lineTo(px, py);
            }
            ctx2d.closePath();
            ctx2d.stroke();
        }

        ctx2d.globalAlpha = 0.82;
        ctx2d.strokeStyle = pal.ringCore;
        ctx2d.lineWidth = 4 * (w / 512);
        for (const aDeg of [18, 96, 174, 248, 316]) {
            const ang = (aDeg * Math.PI) / 180;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * maxR * 0.08, cy + Math.sin(ang) * maxR * 0.08);
            ctx2d.lineTo(cx + Math.cos(ang + 0.06) * maxR * 0.52, cy + Math.sin(ang + 0.06) * maxR * 0.52);
            ctx2d.lineTo(cx + Math.cos(ang - 0.04) * maxR * 0.88, cy + Math.sin(ang - 0.04) * maxR * 0.88);
            ctx2d.stroke();
        }
        ctx2d.globalAlpha = 1.0;
    }, { width: 512, height: 512, roughness: 0.22, metalness: 0.08, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arizona_jasper;
        const cHex = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_petrified_sand) matByName.mat_petrified_sand.color.set(p.sand);
        if (matByName.mat_petrified_strata) matByName.mat_petrified_strata.color.set(p.strata);
        if (matByName.mat_petrified_bark) matByName.mat_petrified_bark.color.set(p.bark);
        if (matByName.mat_petrified_inner) matByName.mat_petrified_inner.color.set(p.innerWood);
        if (matByName.mat_petrified_agate) matByName.mat_petrified_agate.color.set(p.agate);
        if (matByName.mat_petrified_flora) matByName.mat_petrified_flora.color.set(p.flora);
        if (matByName.mat_petrified_amber) matByName.mat_petrified_amber.color.set(p.amber);
        if (matByName.mat_petrified_crystal) {
            matByName.mat_petrified_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_petrified_crystal, cHex, 0.16);
            setNightEmissive(matByName.mat_petrified_crystal, cHex, 1.35);
        }
    });

    const plinth = markNamedPart(makeMesh('desert_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45, 0.94), matSand));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const strataSlab = markNamedPart(makeMesh('sandstone_strata_ledge', makeRoundedBox(L.plinthW - 0.34 * S, 0.14 * S, L.plinthD - 0.38 * S, 0.05 * S, 2, 2.4, 0.92), matStrata));
    strataSlab.position.set(-0.06 * S, L.plinthH + 0.04 * S, -0.04 * S);
    animGroup.add(strataSlab);

    const moundGeoA = makeSmoothBlob(0.56 * S, { wSeg: 12, hSeg: 8, amp: 0.10, scaleX: 1.95, scaleY: 0.42, scaleZ: 1.15, seed: 11 });
    const moundA = makeMesh('sand_drift_west', moundGeoA, matSand);
    moundA.position.set(-L.plinthW * 0.18, L.plinthH + 0.06 * S, -0.10 * S);
    animGroup.add(moundA);
    moundGeoA.dispose();

    const moundGeoB = makeSmoothBlob(0.42 * S, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: 1.45, scaleY: 0.36, scaleZ: 1.10, seed: 23 });
    const moundB = makeMesh('sand_drift_east', moundGeoB, matSand);
    moundB.position.set(L.plinthW * 0.20, L.plinthH + 0.04 * S, 0.18 * S);
    animGroup.add(moundB);
    moundGeoB.dispose();

    const trunkGroup = makeGroup('petrified_trunk_assembly');
    trunkGroup.position.set(-0.14 * S, L.plinthH + L.rTrunk * 0.74, -0.06 * S);
    trunkGroup.rotation.set(0, -0.20, 0.03);
    animGroup.add(trunkGroup);

    const makeOrganicRingProfile = (ptsCount, wobbleAmp, phase) => {
        const pts = [];
        for (let i = 0; i < ptsCount; i++) {
            const a = (i / ptsCount) * Math.PI * 2;
            const r = 1.0 + wobbleAmp * Math.sin(a * 4 + phase) + wobbleAmp * 0.55 * Math.cos(a * 7 - phase * 1.3);
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const halfMain = L.mainLen * 0.5;
    const trunkPath = [
        [-halfMain, -0.04 * S, 0.02 * S],
        [-halfMain * 0.45, 0.01 * S, -0.03 * S],
        [halfMain * 0.12, 0.04 * S, -0.01 * S],
        [halfMain, 0.03 * S, 0.02 * S]
    ];
    const trunkStations = [
        { t: 0.0, profile: makeOrganicRingProfile(14, 0.09, 0.2), scaleX: L.rRoot, scaleY: L.rRoot * 0.94 },
        { t: 0.24, profile: makeOrganicRingProfile(14, 0.07, 0.8), scaleX: L.rTrunk * 1.12, scaleY: L.rTrunk * 1.04 },
        { t: 0.62, profile: makeOrganicRingProfile(14, 0.06, 1.5), scaleX: L.rTrunk * 0.98, scaleY: L.rTrunk * 0.96 },
        { t: 1.0, profile: makeOrganicRingProfile(14, 0.05, 2.1), scaleX: L.rCut, scaleY: L.rCut * 0.98 }
    ];
    const mainTrunkGeo = makeLoftSurface(trunkPath, trunkStations, {
        tubularSeg: 16, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const mainTrunk = markNamedPart(makeMesh('petrified_trunk_main', mainTrunkGeo, matBark));
    trunkGroup.add(mainTrunk);

    const ridgeAngles = [0.15, 0.92, 1.75, 2.58, 3.40, 4.22, 5.10, 5.75];
    for (let i = 0; i < ridgeAngles.length; i++) {
        const ang = ridgeAngles[i];
        const x0 = -halfMain * (0.86 - (i % 3) * 0.08);
        const x1 = halfMain * (0.88 - ((i + 1) % 3) * 0.10);
        const r0 = L.rTrunk * (1.06 + (i % 2) * 0.06);
        const r1 = L.rCut * 0.98;
        const pts = [
            [x0, Math.sin(ang) * r0, Math.cos(ang) * r0],
            [(x0 + x1) * 0.5, Math.sin(ang + 0.14) * (L.rTrunk * 1.02) + 0.02 * S, Math.cos(ang + 0.14) * (L.rTrunk * 1.02)],
            [x1, Math.sin(ang + 0.06) * r1 + 0.03 * S, Math.cos(ang + 0.06) * r1]
        ];
        const ridgeGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, [0.068 * S, 0.056 * S, 0.044 * S], 8, 6, { profile: 'd_trim', aspect: 1.25, capEnds: true }));
        const ridge = makeMesh(`bark_ridge_${i + 1}`, ridgeGeo, i % 3 === 0 ? matInner : matBark);
        trunkGroup.add(ridge);
    }

    const rootSpecs = [
        { ang: -0.55, spreadZ: 0.56, dropY: -0.34, rad: 0.16 },
        { ang: 0.35, spreadZ: -0.52, dropY: -0.32, rad: 0.15 },
        { ang: 0.05, spreadZ: 0.14, dropY: -0.28, rad: 0.18 },
        { ang: -0.25, spreadZ: -0.24, dropY: -0.30, rad: 0.14 }
    ];
    for (let ri = 0; ri < rootSpecs.length; ri++) {
        const rs = rootSpecs[ri];
        const pts = [
            [-halfMain * 0.72, -0.02 * S, rs.spreadZ * 0.35 * S],
            [-halfMain * 1.06, rs.dropY * 0.55 * S, rs.spreadZ * 0.78 * S],
            [-halfMain * 1.24, rs.dropY * S, rs.spreadZ * S]
        ];
        const rootGeo = makeTaperedTube(pts, [rs.rad * S, rs.rad * 0.74 * S, rs.rad * 0.44 * S], 8, 7, { capEnds: true });
        const rootMesh = markNamedPart(makeMesh(`flared_root_${ri + 1}`, rootGeo, ri % 2 === 0 ? matBark : matStrata));
        trunkGroup.add(rootMesh);
    }

    const branchSpecs = [
        { name: 'branch_stub_back', p0: [-halfMain * 0.18, L.rTrunk * 0.58, -L.rTrunk * 0.52], p1: [-halfMain * 0.04, L.rTrunk * 1.32, -L.rTrunk * 0.94], r0: 0.16 * S, r1: 0.11 * S },
        { name: 'branch_stub_upper', p0: [halfMain * 0.24, L.rTrunk * 0.62, L.rTrunk * 0.38], p1: [halfMain * 0.42, L.rTrunk * 1.20, L.rTrunk * 0.62], r0: 0.13 * S, r1: 0.09 * S }
    ];
    for (const bs of branchSpecs) {
        const mid = [
            (bs.p0[0] + bs.p1[0]) * 0.5,
            (bs.p0[1] + bs.p1[1]) * 0.5 + 0.04 * S,
            (bs.p0[2] + bs.p1[2]) * 0.5
        ];
        const bGeo = makeTaperedTube([bs.p0, mid, bs.p1], [bs.r0, (bs.r0 + bs.r1) * 0.5, bs.r1], 7, 7, { capEnds: true });
        const bMesh = markNamedPart(makeMesh(bs.name, bGeo, matBark));
        trunkGroup.add(bMesh);
        const capMesh = makeMesh(`${bs.name}_mineral_cap`, makeFaceted(makeSmoothBlob(bs.r1 * 0.92, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 0.55 })), matAgate);
        capMesh.position.set(bs.p1[0], bs.p1[1], bs.p1[2]);
        trunkGroup.add(capMesh);
    }

    const makeDiscPts = (radius, segs, wobble) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            const r = radius * (1 + wobble * Math.sin(a * 4 + 0.5) + wobble * 0.5 * Math.cos(a * 7));
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const cutEndGroup = makeGroup('trunk_cut_end_group');
    cutEndGroup.position.set(halfMain - 0.02 * S, 0.03 * S, 0.02 * S);
    cutEndGroup.rotation.set(0, Math.PI * 0.5, 0);
    trunkGroup.add(cutEndGroup);

    const cutCollar = makeMesh('trunk_cut_bark_collar', makeBeveledExtrude(makeDiscPts(L.rCut * 1.03, 18, 0.04), 0.08 * S, 0.018 * S, { axis: 'z', bevelSegments: 2 }), matInner);
    cutCollar.position.set(0, 0, 0.01 * S);
    cutEndGroup.add(cutCollar);

    const cutFace = markNamedPart(makeMesh('trunk_cut_agate_face', makeBeveledExtrude(makeDiscPts(L.rCut * 0.93, 20, 0.02), 0.05 * S, 0.012 * S, { axis: 'z', bevelSegments: 2 }), matAgate));
    cutFace.position.set(0, 0, 0.038 * S);
    cutEndGroup.add(cutFace);

    mountSurfaceDecal('trunk_rings_decal', cutFace, ringDecalMat, [L.rCut * 1.66, L.rCut * 1.66], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: cutEndGroup
    });

    const amberGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.35, scaleY: 0.85, scaleZ: 0.95 });
    for (const [ai, ax, ay, az] of [
        [1, -halfMain * 0.25, L.rTrunk * 0.86, L.rTrunk * 0.36],
        [2, halfMain * 0.34, L.rTrunk * 0.42, L.rTrunk * 0.82],
        [3, -halfMain * 0.05, L.rTrunk * 0.72, -L.rTrunk * 0.68]
    ]) {
        const amb = makeMesh(`fossil_amber_nodule_${ai}`, amberGeo, matAmber);
        amb.position.set(ax, ay, az);
        trunkGroup.add(amb);
    }
    amberGeo.dispose();

    const makeCrystalPrismGeo = (rBase, height) => {
        const raw = makeLatheProfile([
            [0, 0],
            [rBase, 0.01 * S],
            [rBase * 0.92, height * 0.72],
            [rBase * 0.35, height * 0.92],
            [0, height]
        ], 6);
        return bakeConvexEdgeHighlight(makeFaceted(raw));
    };

    if (L.hasCrystalClusters) {
        const vugSpecs = [
            { pos: [0.06 * S, L.rTrunk * 0.86, 0.14 * S], count: 5, baseR: 0.075 * S, baseH: 0.30 * S, tiltBias: 0.28 },
            { pos: [-halfMain * 0.48, L.rTrunk * 0.72, 0.36 * S], count: 4, baseR: 0.062 * S, baseH: 0.24 * S, tiltBias: 0.38 },
            { pos: [halfMain * 0.38, L.rTrunk * 0.30, -L.rTrunk * 0.74], count: 4, baseR: 0.058 * S, baseH: 0.22 * S, tiltBias: 0.45 }
        ];
        for (let vi = 0; vi < vugSpecs.length; vi++) {
            const vs = vugSpecs[vi];
            const vugGroup = makeGroup(`crystal_vug_cluster_${vi + 1}`);
            vugGroup.position.set(vs.pos[0], vs.pos[1], vs.pos[2]);
            trunkGroup.add(vugGroup);

            const bed = makeMesh(`crystal_bed_${vi + 1}`, makeFaceted(makeSmoothBlob(vs.baseR * 1.9, { wSeg: 8, hSeg: 6, amp: 0.10, scaleY: 0.52 })), matInner);
            vugGroup.add(bed);

            for (let ci = 0; ci < vs.count; ci++) {
                const ang = (ci / vs.count) * Math.PI * 2 + vi * 0.7;
                const hScale = ci === 0 ? 1.0 : 0.58 + (ci % 3) * 0.15;
                const cGeo = makeCrystalPrismGeo(vs.baseR * (ci === 0 ? 1.0 : 0.74), vs.baseH * hScale);
                const cMesh = markNamedPart(makeMesh(`crystal_prism_${vi + 1}_${ci + 1}`, cGeo, matCrystal));
                cMesh.position.set(Math.cos(ang) * vs.baseR * (ci === 0 ? 0.1 : 0.75), -0.02 * S, Math.sin(ang) * vs.baseR * (ci === 0 ? 0.1 : 0.75));
                cMesh.rotation.set(Math.sin(ang) * vs.tiltBias, ang, -Math.cos(ang) * vs.tiltBias);
                vugGroup.add(cMesh);
            }
        }
    }

    let splitGroup = null;
    if (L.hasSplitLogAndFlora) {
        const splitX = Math.min(L.plinthW * 0.5 - L.rSplit - 0.18 * S, halfMain * 0.88 + 0.34 * S);
        const splitZ = Math.min(L.plinthD * 0.5 - L.rSplit - 0.16 * S, 0.42 * S);
        splitGroup = makeGroup('split_fossil_drum_group');
        splitGroup.position.set(splitX, L.plinthH + L.rSplit * 0.68, splitZ);
        splitGroup.rotation.set(0.04, 0.32, -0.05);
        animGroup.add(splitGroup);

        const sHalf = L.splitLen * 0.5;
        const splitGeo = makeLoftSurface(
            [[-sHalf, 0, 0], [0, 0.02 * S, 0], [sHalf, 0, 0]],
            [
                { t: 0.0, profile: makeOrganicRingProfile(12, 0.06, 0.9), scaleX: L.rSplit * 1.04, scaleY: L.rSplit * 0.98 },
                { t: 0.5, profile: makeOrganicRingProfile(12, 0.07, 1.6), scaleX: L.rSplit, scaleY: L.rSplit * 0.96 },
                { t: 1.0, profile: makeOrganicRingProfile(12, 0.05, 2.3), scaleX: L.rSplit * 0.94, scaleY: L.rSplit * 0.94 }
            ],
            { tubularSeg: 8, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
        );
        const splitDrum = markNamedPart(makeMesh('petrified_split_drum', splitGeo, matBark));
        splitGroup.add(splitDrum);

        const splitFaceGroup = makeGroup('split_drum_face_group');
        splitFaceGroup.position.set(sHalf - 0.015 * S, 0, 0);
        splitFaceGroup.rotation.set(0, Math.PI * 0.5, 0);
        splitGroup.add(splitFaceGroup);

        const splitFace = makeMesh('split_drum_agate_face', makeBeveledExtrude(makeDiscPts(L.rSplit * 0.88, 16, 0.02), 0.04 * S, 0.01 * S, { axis: 'z', bevelSegments: 2 }), matAgate);
        splitFace.position.set(0, 0, 0.02 * S);
        splitFaceGroup.add(splitFace);

        mountSurfaceDecal('split_rings_decal', splitFace, ringDecalMat, [L.rSplit * 1.54, L.rSplit * 1.54], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: splitFaceGroup
        });

        const agaveSpots = [
            { x: -L.plinthW * 0.30, z: L.plinthD * 0.28, sc: 1.0 },
            { x: L.plinthW * 0.12, z: -L.plinthD * 0.30, sc: 0.82 }
        ];
        for (let ai = 0; ai < agaveSpots.length; ai++) {
            const sp = agaveSpots[ai];
            const agaveGrp = makeGroup(`desert_agave_${ai + 1}`);
            agaveGrp.position.set(sp.x, L.plinthH + 0.04 * S, sp.z);
            animGroup.add(agaveGrp);
            for (let li = 0; li < 7; li++) {
                const a = (li / 7) * Math.PI * 2 + ai * 0.5;
                const inner = li >= 4;
                const len = (inner ? 0.20 : 0.30) * S * sp.sc;
                const pts = [
                    [0, 0, 0],
                    [Math.cos(a) * len * 0.55, (inner ? 0.16 : 0.11) * S * sp.sc, Math.sin(a) * len * 0.55],
                    [Math.cos(a) * len, (inner ? 0.24 : 0.16) * S * sp.sc, Math.sin(a) * len]
                ];
                const leafGeo = makeTaperedTube(pts, [0.055 * S * sp.sc, 0.042 * S * sp.sc, 0.012 * S * sp.sc], 6, 5, { profile: 'ribbon', aspect: 0.45, capEnds: true });
                const leaf = makeMesh(`agave_leaf_${ai + 1}_${li + 1}`, leafGeo, matFlora);
                agaveGrp.add(leaf);
            }
        }
    }

    const rockSpecs = [
        { x: -L.plinthW * 0.32, z: -L.plinthD * 0.24, r: 0.22 * S, sx: 1.3, sy: 0.72, sz: 1.05, seed: 31 },
        { x: L.plinthW * 0.28, z: -L.plinthD * 0.22, r: 0.18 * S, sx: 1.15, sy: 0.68, sz: 1.25, seed: 47 },
        { x: -0.18 * S, z: L.plinthD * 0.32, r: 0.16 * S, sx: 1.35, sy: 0.62, sz: 0.95, seed: 59 },
        { x: L.plinthW * 0.04, z: L.plinthD * 0.34, r: 0.11 * S, sx: 1.2, sy: 0.65, sz: 1.1, seed: 73 }
    ];
    for (let bi = 0; bi < rockSpecs.length; bi++) {
        const rs = rockSpecs[bi];
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rs.r, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: rs.sx, scaleY: rs.sy, scaleZ: rs.sz, seed: rs.seed
        })));
        const rock = makeMesh(`desert_boulder_${bi + 1}`, rockGeo, bi % 2 === 0 ? matStrata : matSand);
        rock.position.set(rs.x, L.plinthH + rs.r * rs.sy * 0.42, rs.z);
        rock.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(rock);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.42], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [-0.14 * S, L.trunkTopY, -0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.plinthH, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(plinth, { name: 'col_plinth_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(trunkGroup, { name: 'col_trunk_main', type: 'box', parentNode: animGroup, layer: 'foliage' });
    if (splitGroup) {
        addAutoCollider(splitGroup, { name: 'col_split_drum', type: 'box', parentNode: animGroup, layer: 'foliage' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}