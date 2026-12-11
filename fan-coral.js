// Asset: fan_coral | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Style: vinyl_chibi
export const meta = {
    id: 'fan_coral',
    name: 'Gorgonian Fan Coral',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['underwater_flora', 'bioluminescent_night', 'reef_cover'],
    sceneTags: ['coral', 'fan_coral', 'gorgonian', 'reef', 'underwater', 'ocean', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_reef', options: ['crimson_reef', 'amber_sunburst', 'amethyst_abyss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fanSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.25, step: 0.05 },
        branchDensity: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasReefCluster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Sea Fan', values: { colorway: 'crimson_reef', accentColor: '', fanSpread: 1.0, branchDensity: 3, hasReefCluster: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Reef Sprout', values: { colorway: 'amber_sunburst', accentColor: '', fanSpread: 0.80, branchDensity: 2, hasReefCluster: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Giant Gorgonian', values: { colorway: 'crimson_reef', accentColor: '', fanSpread: 1.25, branchDensity: 4, hasReefCluster: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Bioluminescent Reef', values: { colorway: 'amethyst_abyss', accentColor: '#00E5FF', fanSpread: 1.05, branchDensity: 3, hasReefCluster: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Golden Lattice', values: { colorway: 'amber_sunburst', accentColor: '#FF9E2C', fanSpread: 1.15, branchDensity: 4, hasReefCluster: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['brain_coral_mound', 'giant_clam_pearl', 'kelp_forest_clump', 'reef_clownfish'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeImplicitBlob, makeSmoothBlob,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_reef', 'amber_sunburst', 'amethyst_abyss'], 'crimson_reef');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fanSpread = clamp(options.fanSpread, 0.78, 1.25, 1.0);
    const branchDensity = clampInt(options.branchDensity, 2, 4, 3);
    const hasReefCluster = options.hasReefCluster !== undefined ? Boolean(options.hasReefCluster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.30, 1.0);

    setAppliedOptions({ colorway, accentColor, fanSpread, branchDensity, hasReefCluster, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crimson_reef: {
            branch: '#E84A5F',
            stem: '#A62B44',
            trim: '#FF847C',
            stone: '#7E868C',
            sand: '#D9C29C',
            seagrass: '#2F8F6B',
            pearl: '#F8EFE4',
            glow: '#FFB347'
        },
        amber_sunburst: {
            branch: '#F48B29',
            stem: '#B84B1B',
            trim: '#FFD166',
            stone: '#877F76',
            sand: '#E2C899',
            seagrass: '#4A9C5D',
            pearl: '#FFF5E1',
            glow: '#FFE66D'
        },
        amethyst_abyss: {
            branch: '#9B4DCA',
            stem: '#5C2483',
            trim: '#E07BE0',
            stone: '#5E6878',
            sand: '#9AA8B8',
            seagrass: '#247B86',
            pearl: '#E6F4F9',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_reef;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        fanSpread,
        branchDensity,
        hasReefCluster,
        baseW: 0.76 * S,
        baseH: 0.24 * S,
        baseD: 0.62 * S,
        holdfastY: 0.19 * S,
        rHoldfast: 0.075 * S,
        fanH: 0.92 * fanSpread * S,
        fanW: 0.96 * fanSpread * S,
        fanCupZ: 0.14 * fanSpread * S,
        rMainStem: 0.036 * S,
        rTip: 0.011 * S,
        rStrut: 0.010 * S,
        rPolyp: 0.019 * S
    });

    const matStone = makeMat('mat_reef_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.89,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matSand = makeMat('mat_reef_sand', 'stone_mineral', {
        color: pal.sand,
        roughness: 0.91,
        metalness: 0.01,
        microKind: 'cork'
    });
    const matStem = makeMat('mat_coral_stem', 'organic_skin', {
        color: pal.stem,
        roughness: 0.48,
        metalness: 0.04,
        microKind: 'scales'
    });
    const matBranch = makeMat('mat_coral_branch', 'primary_surface', {
        color: pal.branch,
        roughness: 0.42,
        metalness: 0.05,
        microKind: 'scales'
    });
    const matTrim = makeMat('mat_coral_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.36,
        metalness: 0.06
    });
    const matSeagrass = makeMat('mat_reef_seagrass', 'cloth_accent', {
        color: pal.seagrass,
        roughness: 0.58,
        metalness: 0.02
    });
    const matPearl = makeMat('mat_reef_pearl', 'metal_hardware', {
        color: pal.pearl,
        roughness: 0.14,
        metalness: 0.36,
        hdrMetalness: 0.68
    });
    const matPolypGlow = makeMat('mat_polyp_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.50 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });
    registerMaterialEffect(matPolypGlow, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.30] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_reef;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reef_stone) matByName.mat_reef_stone.color.set(p.stone);
        if (matByName.mat_reef_sand) matByName.mat_reef_sand.color.set(p.sand);
        if (matByName.mat_coral_stem) matByName.mat_coral_stem.color.set(p.stem);
        if (matByName.mat_coral_branch) matByName.mat_coral_branch.color.set(p.branch);
        if (matByName.mat_coral_trim) matByName.mat_coral_trim.color.set(p.trim);
        if (matByName.mat_reef_seagrass) matByName.mat_reef_seagrass.color.set(p.seagrass);
        if (matByName.mat_reef_pearl) matByName.mat_reef_pearl.color.set(p.pearl);
        if (matByName.mat_polyp_glow) {
            matByName.mat_polyp_glow.color.set(g);
            setDayEmissive(matByName.mat_polyp_glow, g, 0.18);
            setNightEmissive(matByName.mat_polyp_glow, g, 1.50);
        }
    });

    const reefBaseGroup = makeGroup('reef_base_group');
    const fanCanopyGroup = makeGroup('fan_canopy_group');
    animGroup.add(reefBaseGroup, fanCanopyGroup);

    // 1. Porous Limestone Reef Base (makeImplicitBlob with add lobes + eroded sub pockets)
    const reefBlobGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.11 * S, 0], rx: 0.34 * S, ry: 0.13 * S, rz: 0.28 * S },
        { op: 'add', pos: [-0.21 * S, 0.09 * S, 0.08 * S], rx: 0.19 * S, ry: 0.10 * S, rz: 0.17 * S },
        { op: 'add', pos: [0.22 * S, 0.10 * S, -0.07 * S], rx: 0.20 * S, ry: 0.11 * S, rz: 0.18 * S },
        { op: 'add', pos: [0.05 * S, 0.16 * S, -0.03 * S], rx: 0.16 * S, ry: 0.10 * S, rz: 0.15 * S },
        { op: 'sub', pos: [-0.14 * S, 0.14 * S, 0.19 * S], r: 0.075 * S },
        { op: 'sub', pos: [0.16 * S, 0.13 * S, -0.18 * S], r: 0.070 * S }
    ], { resolution: lodSeg(18, 12), blend: 0.06 * S, noiseAmp: 0.018 * S, noiseFreq: 4.5, seed: 42 });
    const reefBaseMesh = markNamedPart(makeMesh('reef_base_rock', reefBlobGeo, matStone));
    reefBaseGroup.add(reefBaseMesh);

    const boulderConfigs = [
        { name: 'reef_boulder_fl', pos: [-0.26 * S, 0.07 * S, 0.16 * S], r: 0.11 * S, sx: 1.25, sy: 0.72, sz: 1.05, mat: matSand },
        { name: 'reef_boulder_br', pos: [0.28 * S, 0.08 * S, -0.14 * S], r: 0.12 * S, sx: 1.15, sy: 0.80, sz: 1.10, mat: matStone },
        { name: 'reef_boulder_back', pos: [-0.08 * S, 0.07 * S, -0.22 * S], r: 0.10 * S, sx: 1.30, sy: 0.68, sz: 0.95, mat: matSand }
    ];
    for (const bc of boulderConfigs) {
        const bGeo = makeSmoothBlob(bc.r, { wSeg: lodSeg(10, 7), hSeg: lodSeg(8, 6), amp: 0.12, scaleX: bc.sx, scaleY: bc.sy, scaleZ: bc.sz });
        const bMesh = makeMesh(bc.name, bGeo, bc.mat);
        bMesh.position.set(bc.pos[0], bc.pos[1], bc.pos[2]);
        bMesh.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
        reefBaseGroup.add(bMesh);
    }

    // 2. Flared Holdfast Trunk & Root Buttresses
    const holdfastPts = [
        [0, -0.02 * S],
        [L.rHoldfast * 1.45, -0.02 * S],
        [L.rHoldfast * 1.28, 0.03 * S],
        [L.rHoldfast * 0.88, 0.08 * S],
        [L.rHoldfast * 0.68, 0.15 * S],
        [L.rHoldfast * 0.56, 0.21 * S],
        [0, 0.22 * S]
    ];
    const holdfastMesh = markNamedPart(makeMesh('coral_holdfast', makeLatheProfile(holdfastPts, lodSeg(14, 10)), matStem));
    holdfastMesh.position.set(0, L.holdfastY - 0.02 * S, 0);
    fanCanopyGroup.add(holdfastMesh);

    for (let rIdx = 0; rIdx < 4; rIdx++) {
        const ang = (rIdx / 4) * Math.PI * 2 + 0.35;
        const rootPts = [
            [Math.cos(ang) * L.rHoldfast * 0.52, L.holdfastY + 0.08 * S, Math.sin(ang) * L.rHoldfast * 0.52],
            [Math.cos(ang) * L.rHoldfast * 1.35, L.holdfastY + 0.01 * S, Math.sin(ang) * L.rHoldfast * 1.35],
            [Math.cos(ang) * L.rHoldfast * 2.15, L.holdfastY - 0.06 * S, Math.sin(ang) * L.rHoldfast * 2.15]
        ];
        const rootMesh = makeMesh(`coral_root_${rIdx + 1}`, makeTaperedTube(rootPts, [0.028 * S, 0.020 * S, 0.012 * S], lodSeg(8, 6), lodSeg(7, 5)), matStem);
        fanCanopyGroup.add(rootMesh);
    }

    // 3. Primary Gorgonian Fan Ribs, Anastomosing Lattice Struts & Forked Crown Twigs
    const ribCount = branchDensity + 3; // 5, 6, or 7 main ribs
    const originY = L.holdfastY + 0.14 * S;
    const ribSamples = [];
    const polypAnchors = [];

    for (let i = 0; i < ribCount; i++) {
        const u = ribCount > 1 ? (i / (ribCount - 1)) * 2 - 1 : 0; // -1 to +1
        const angleDeg = u * 54 + (rand() - 0.5) * 4;
        const rad = angleDeg * (Math.PI / 180);
        const reach = L.fanH * (0.76 + 0.24 * Math.cos(u * Math.PI * 0.45)) * (0.95 + rand() * 0.10);
        const cupZ = L.fanCupZ * (u * u * 0.85 - 0.18) + Math.sin(u * Math.PI * 1.3) * 0.045 * S;

        const p0 = [u * 0.025 * S, originY - 0.03 * S, 0];
        const p1 = [Math.sin(rad) * reach * 0.34, originY + Math.cos(rad) * reach * 0.34, cupZ * 0.35 + 0.02 * S];
        const p2 = [Math.sin(rad) * reach * 0.68 + (rand() - 0.5) * 0.03 * S, originY + Math.cos(rad) * reach * 0.68, cupZ * 0.72];
        const p3 = [Math.sin(rad) * reach * 1.02, originY + Math.cos(rad) * reach * 0.98, cupZ];

        const ribMesh = markNamedPart(makeMesh(
            `coral_rib_${i + 1}`,
            makeTaperedTube([p0, p1, p2, p3], [L.rMainStem, L.rMainStem * 0.74, L.rMainStem * 0.48, L.rTip], lodSeg(14, 9), lodSeg(8, 6)),
            i % 2 === 0 ? matBranch : matStem
        ));
        fanCanopyGroup.add(ribMesh);
        ribSamples.push([p0, p1, p2, p3]);

        // Add forked upper crown twigs on each main rib
        const twigSide = i % 2 === 0 ? 1 : -1;
        const twigAngle = rad + twigSide * 0.32;
        const twigLen = reach * 0.26;
        const twStart = p2;
        const twMid = [
            twStart[0] + Math.sin(twigAngle) * twigLen * 0.55,
            twStart[1] + Math.cos(twigAngle) * twigLen * 0.55,
            twStart[2] + twigSide * 0.025 * S
        ];
        const twEnd = [
            twStart[0] + Math.sin(twigAngle) * twigLen,
            twStart[1] + Math.cos(twigAngle) * twigLen * 0.96,
            twStart[2] + twigSide * 0.04 * S
        ];
        const twigMesh = makeMesh(
            `coral_twig_${i + 1}`,
            makeTaperedTube([twStart, twMid, twEnd], [L.rMainStem * 0.46, L.rMainStem * 0.28, L.rTip * 0.85], lodSeg(8, 5), lodSeg(6, 5)),
            matBranch
        );
        fanCanopyGroup.add(twigMesh);

        // Collect polyp anchor coordinates along rib & twig tips
        polypAnchors.push({ pos: p3, sideZ: 0.008 * S });
        polypAnchors.push({ pos: twEnd, sideZ: -0.008 * S });
        if (i > 0 && i < ribCount - 1) {
            polypAnchors.push({ pos: p2, sideZ: (i % 2 === 0 ? 1 : -1) * 0.014 * S });
        }
    }

    // Cross-vein anastomosing lattice struts connecting adjacent ribs
    const tiers = branchDensity >= 4 ? [1, 2, 3] : [1, 2];
    for (let i = 0; i < ribSamples.length - 1; i++) {
        const ribA = ribSamples[i];
        const ribB = ribSamples[i + 1];
        for (const tIdx of tiers) {
            const ptA = ribA[tIdx];
            const ptB = ribB[tIdx];
            const midPt = [
                (ptA[0] + ptB[0]) * 0.5,
                (ptA[1] + ptB[1]) * 0.5 + 0.028 * S,
                (ptA[2] + ptB[2]) * 0.5 + ((i + tIdx) % 2 === 0 ? 0.015 * S : -0.015 * S)
            ];
            const strutMesh = makeMesh(
                `coral_lattice_${i + 1}_${tIdx}`,
                makeTaperedTube([ptA, midPt, ptB], [L.rStrut * 1.15, L.rStrut * 0.85, L.rStrut * 1.15], lodSeg(7, 5), lodSeg(6, 5)),
                tIdx === 3 ? matTrim : matBranch
            );
            fanCanopyGroup.add(strutMesh);
            if (tIdx === 2) {
                polypAnchors.push({ pos: midPt, sideZ: (i % 2 === 0 ? -1 : 1) * 0.012 * S });
            }
        }
    }

    // 4. Hero Asymmetric Secondary Offset Fan Frond (+X / -Z flank for rich 3D depth)
    const sideFanGroup = makeGroup('coral_side_fan');
    sideFanGroup.position.set(0.11 * S, L.holdfastY + 0.06 * S, -0.08 * S);
    sideFanGroup.rotation.set(-0.14, 0.58, -0.18);
    fanCanopyGroup.add(sideFanGroup);

    const sideRibs = [];
    for (let j = 0; j < 3; j++) {
        const su = j - 1; // -1, 0, +1
        const sRad = su * 0.56;
        const sLen = L.fanH * (0.48 + (1 - Math.abs(su)) * 0.14);
        const sp0 = [0, -0.04 * S, 0];
        const sp1 = [Math.sin(sRad) * sLen * 0.52, Math.cos(sRad) * sLen * 0.52, 0.025 * S];
        const sp2 = [Math.sin(sRad) * sLen, Math.cos(sRad) * sLen * 0.96, -0.015 * S];
        const sRib = makeMesh(
            `coral_side_rib_${j + 1}`,
            makeTaperedTube([sp0, sp1, sp2], [L.rMainStem * 0.72, L.rMainStem * 0.48, L.rTip * 0.9], lodSeg(10, 6), lodSeg(6, 5)),
            matTrim
        );
        sideFanGroup.add(sRib);
        sideRibs.push([sp0, sp1, sp2]);
    }
    for (let j = 0; j < 2; j++) {
        makeStrutBetween(`coral_side_strut_${j + 1}`, sideRibs[j][1], sideRibs[j + 1][1], L.rStrut * 0.95, matBranch, { parent: sideFanGroup, embed: 0.012 * S });
    }

    // 5. Sculpted Bioluminescent Polyp Buds along Front & Back of Fan
    const polypGeo = makeSmoothBlob(L.rPolyp, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.10, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0 });
    for (let pIdx = 0; pIdx < polypAnchors.length; pIdx++) {
        const pa = polypAnchors[pIdx];
        const polyp = makeMesh(`coral_polyp_${pIdx + 1}`, polypGeo, matPolypGlow, false);
        polyp.position.set(pa.pos[0], pa.pos[1], pa.pos[2] + pa.sideZ);
        fanCanopyGroup.add(polyp);
    }
    polypGeo.dispose();

    // 6. Optional Reef Cluster (Organ-Pipe Tube Corals, Barnacles, Pearl Shell & Swaying Seagrass)
    if (hasReefCluster) {
        const tubeConfigs = [
            { name: 'tube_coral_1', pos: [-0.21 * S, 0.14 * S, 0.11 * S], h: 0.22 * S, r: 0.036 * S, rx: 0.16, rz: 0.22 },
            { name: 'tube_coral_2', pos: [-0.15 * S, 0.15 * S, 0.16 * S], h: 0.17 * S, r: 0.030 * S, rx: 0.24, rz: 0.08 },
            { name: 'tube_coral_3', pos: [-0.26 * S, 0.12 * S, 0.04 * S], h: 0.15 * S, r: 0.028 * S, rx: -0.06, rz: 0.30 }
        ];
        for (const tc of tubeConfigs) {
            const tProfile = [
                [0, -0.03 * S],
                [tc.r * 0.85, -0.03 * S],
                [tc.r * 0.78, tc.h * 0.45],
                [tc.r * 1.12, tc.h * 0.92],
                [tc.r * 0.98, tc.h],
                [tc.r * 0.56, tc.h * 0.94],
                [0, tc.h * 0.82]
            ];
            const tMesh = markNamedPart(makeMesh(tc.name, bakeConvexEdgeHighlight(makeLatheProfile(tProfile, lodSeg(12, 8))), matTrim));
            tMesh.position.set(tc.pos[0], tc.pos[1], tc.pos[2]);
            tMesh.rotation.set(tc.rx, 0, tc.rz);
            reefBaseGroup.add(tMesh);

            const tCore = makeMesh(`${tc.name}_glow`, makeSmoothBlob(tc.r * 0.42, { wSeg: 7, hSeg: 5, amp: 0.06 }), matPolypGlow, false);
            tCore.position.set(0, tc.h * 0.88, 0);
            tMesh.add(tCore);
        }

        // Glossy Pearlescent Reef Shell on +X/+Z shelf
        const shellPts = [
            [0, 0],
            [0.065 * S, 0.008 * S],
            [0.072 * S, 0.024 * S],
            [0.045 * S, 0.042 * S],
            [0, 0.046 * S]
        ];
        const shellMesh = markNamedPart(makeMesh('reef_pearl_shell', makeLatheProfile(shellPts, lodSeg(12, 8), [1.15, 0.85, 0.95]), matPearl));
        shellMesh.position.set(0.20 * S, 0.16 * S, 0.11 * S);
        shellMesh.rotation.set(0.24, -0.45, -0.18);
        reefBaseGroup.add(shellMesh);

        // Reef Barnacles for chunky tactile detail
        const barnaclePts = [
            [0, -0.015 * S],
            [0.036 * S, -0.015 * S],
            [0.024 * S, 0.032 * S],
            [0.015 * S, 0.036 * S],
            [0, 0.024 * S]
        ];
        const barnGeo = makeLatheProfile(barnaclePts, lodSeg(9, 7));
        for (const [bIdx, bx, by, bz] of [
            [1, 0.25 * S, 0.14 * S, 0.02 * S],
            [2, 0.16 * S, 0.15 * S, 0.17 * S],
            [3, -0.06 * S, 0.16 * S, 0.19 * S]
        ]) {
            const b = makeMesh(`reef_barnacle_${bIdx}`, barnGeo, matSand);
            b.position.set(bx, by, bz);
            b.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
            reefBaseGroup.add(b);
        }
        barnGeo.dispose();

        // Swaying Underwater Seagrass Ribbons behind holdfast (back_34 detail)
        for (let gIdx = 0; gIdx < 3; gIdx++) {
            const gx = (-0.12 + gIdx * 0.11) * S;
            const gz = (-0.16 - (gIdx % 2) * 0.04) * S;
            const gh = (0.26 + gIdx * 0.05) * S;
            const bladePts = [
                [gx, 0.12 * S, gz],
                [gx + (gIdx - 1) * 0.04 * S, 0.12 * S + gh * 0.5, gz - 0.03 * S],
                [gx + (gIdx - 1) * 0.09 * S, 0.12 * S + gh, gz - 0.07 * S]
            ];
            const blade = makeMesh(
                `reef_seagrass_${gIdx + 1}`,
                makeTaperedTube(bladePts, [0.022 * S, 0.018 * S, 0.005 * S], lodSeg(8, 5), lodSeg(6, 5), { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1] }),
                matSeagrass
            );
            reefBaseGroup.add(blade);
        }
    }

    addSocket('front_entry', animGroup, [0, 0.02 * S, L.baseD * 0.55], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tile_center', animGroup, [0, L.holdfastY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('reef_perch', animGroup, [0.20 * S, 0.20 * S, 0.11 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider(reefBaseGroup, { name: 'col_reef_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(fanCanopyGroup, { name: 'col_fan_canopy', type: 'box', parentNode: animGroup, layer: 'foliage' });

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