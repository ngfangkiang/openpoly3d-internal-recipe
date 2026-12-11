// Asset: staghorn_coral_branch | Pack: underwater | OpenPoly3D V1.0 Recipe
// Vinyl-chibi porous limestone reef base with forked Acropora staghorn coral antlers, pale apical tips, and optional reef sponge cluster.

export const meta = {
    id: 'staghorn_coral_branch',
    name: 'Staghorn Coral Branch',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['environment_scatter', 'underwater_reef', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['coral', 'staghorn', 'reef', 'underwater', 'ocean', 'nature', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunset_coral', options: ['sunset_coral', 'magenta_reef', 'turquoise_lagoon', 'amber_atoll'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        branchHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.75, max: 1.35, step: 0.15 },
        branchDensity: { type: 'select', group: 'structure', default: 'lush', options: ['sparse', 'lush', 'dense'] },
        hasReefCluster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sunset Staghorn',
            values: { colorway: 'sunset_coral', accentColor: '', branchHeight: 1.05, branchDensity: 'lush', hasReefCluster: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Sprout',
            values: { colorway: 'amber_atoll', accentColor: '', branchHeight: 0.75, branchDensity: 'sparse', hasReefCluster: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Magenta Reef',
            values: { colorway: 'magenta_reef', accentColor: '', branchHeight: 1.35, branchDensity: 'dense', hasReefCluster: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Bioluminescent Lagoon',
            values: { colorway: 'turquoise_lagoon', accentColor: '#00E5FF', branchHeight: 1.05, branchDensity: 'dense', hasReefCluster: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tall Sparse Antler',
            values: { colorway: 'sunset_coral', accentColor: '#FF9E2C', branchHeight: 1.20, branchDensity: 'sparse', hasReefCluster: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['brain_coral_dome', 'giant_clam_pearl', 'sea_anemone_cluster', 'kelp_forest_stalk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh,
        makeImplicitBlob, makeTaperedTube, makeSmoothBlob, makeLatheProfile,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunset_coral', 'magenta_reef', 'turquoise_lagoon', 'amber_atoll'], 'sunset_coral');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const branchHeight = clamp(options.branchHeight, 0.75, 1.35, 1.05);
    const branchDensity = pick(options.branchDensity, ['sparse', 'lush', 'dense'], 'lush');
    const hasReefCluster = options.hasReefCluster !== undefined ? Boolean(options.hasReefCluster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, branchHeight, branchDensity, hasReefCluster, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        sunset_coral: {
            coral: '#E86A54',
            tip: '#FFF1DE',
            stone: '#7C8288',
            sponge: '#D99B38',
            kelp: '#2E7D64',
            shell: '#F2E6D8',
            glow: '#00E5FF'
        },
        magenta_reef: {
            coral: '#D6457E',
            tip: '#FFE8F2',
            stone: '#6F7582',
            sponge: '#E38B44',
            kelp: '#2B6E68',
            shell: '#F7E9EC',
            glow: '#FF3B9A'
        },
        turquoise_lagoon: {
            coral: '#299EA6',
            tip: '#E4FFF9',
            stone: '#738087',
            sponge: '#E07A5F',
            kelp: '#3D8C5A',
            shell: '#EAF5F2',
            glow: '#00E5FF'
        },
        amber_atoll: {
            coral: '#DE8B3A',
            tip: '#FFF6DC',
            stone: '#877E72',
            sponge: '#B8545C',
            kelp: '#4E8248',
            shell: '#F5ECD8',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunset_coral;
    const glowHex = resolveHex(accentColor, pal.glow);

    const densityTier = branchDensity === 'dense' ? 2 : (branchDensity === 'lush' ? 1 : 0);

    const L = strictLayout({
        S,
        branchHeight: branchHeight * S,
        densityTier,
        baseRadius: 0.44 * S,
        baseH: 0.24 * S,
        holdfastY: 0.16 * S,
        rTrunkBase: 0.072 * S,
        rTrunkMid: 0.048 * S,
        rTrunkTip: 0.026 * S,
        rForkBase: 0.038 * S,
        rForkTip: 0.020 * S,
        rTipCap: 0.028 * S,
        rPolyp: 0.020 * S,
        heroTipX: 0.08 * S,
        heroTipY: (0.20 + branchHeight * 0.96) * S,
        heroTipZ: 0.04 * S
    });

    const matStone = makeMat('mat_reef_limestone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'cool',
        aoBottom: 0.56
    });
    const matCoral = makeMat('mat_coral_body', 'organic_skin', {
        color: pal.coral,
        roughness: 0.56,
        metalness: 0.02,
        microKind: 'cork',
        aoMode: 'warm',
        aoBottom: 0.62
    });
    const matCoralTip = makeMat('mat_coral_tip', 'primary_surface', {
        color: pal.tip,
        roughness: 0.36,
        metalness: 0.04,
        aoMode: 'warm',
        aoBottom: 0.78
    });
    const matSponge = makeMat('mat_reef_sponge', 'secondary_trim', {
        color: pal.sponge,
        roughness: 0.66,
        metalness: 0.02,
        microKind: 'cork',
        aoMode: 'warm',
        aoBottom: 0.60
    });
    const matKelp = makeMat('mat_reef_kelp', 'cloth_accent', {
        color: pal.kelp,
        roughness: 0.44,
        metalness: 0.03,
        aoMode: 'cool',
        aoBottom: 0.58
    });
    const matShell = makeMat('mat_reef_shell', 'metal_hardware', {
        color: pal.shell,
        roughness: 0.16,
        metalness: 0.24,
        hdrMetalness: 0.35
    });
    const matPolypGlow = makeMat('mat_coral_polyp_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunset_coral;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reef_limestone) matByName.mat_reef_limestone.color.set(p.stone);
        if (matByName.mat_coral_body) matByName.mat_coral_body.color.set(p.coral);
        if (matByName.mat_coral_tip) matByName.mat_coral_tip.color.set(p.tip);
        if (matByName.mat_reef_sponge) matByName.mat_reef_sponge.color.set(p.sponge);
        if (matByName.mat_reef_kelp) matByName.mat_reef_kelp.color.set(p.kelp);
        if (matByName.mat_reef_shell) matByName.mat_reef_shell.color.set(p.shell);
        if (matByName.mat_coral_polyp_glow) {
            matByName.mat_coral_polyp_glow.color.set(g);
            setDayEmissive(matByName.mat_coral_polyp_glow, g, 0.18);
            setNightEmissive(matByName.mat_coral_polyp_glow, g, 1.55);
        }
    });

    const baseGroup = makeGroup('reef_base_group');
    const coralGroup = makeGroup('staghorn_canopy_group');
    animGroup.add(baseGroup, coralGroup);

    const reefBaseGeo = makeImplicitBlob([
        { op: 'add', a: [-0.14 * S, 0.11 * S, 0.04 * S], b: [0.16 * S, 0.12 * S, -0.05 * S], r: 0.21 * S },
        { op: 'add', pos: [-0.24 * S, 0.09 * S, 0.14 * S], r: 0.16 * S },
        { op: 'add', pos: [0.22 * S, 0.09 * S, 0.16 * S], r: 0.15 * S },
        { op: 'add', pos: [0.02 * S, 0.10 * S, -0.22 * S], r: 0.16 * S },
        { op: 'add', pos: [0.02 * S, 0.17 * S, 0.02 * S], r: 0.15 * S },
        { op: 'sub', pos: [-0.12 * S, 0.16 * S, 0.24 * S], r: 0.085 * S },
        { op: 'sub', pos: [0.24 * S, 0.14 * S, -0.14 * S], r: 0.08 * S },
        { op: 'sub', pos: [-0.26 * S, 0.13 * S, -0.12 * S], r: 0.075 * S }
    ], { resolution: 26, blend: 0.08 * S, noiseAmp: 0.022 * S, noiseFreq: 3.4, creaseAO: 0.42 });
    const reefBaseMesh = markNamedPart(makeMesh('reef_limestone_base', reefBaseGeo, matStone));
    reefBaseMesh.position.set(0, 0.02 * S, 0);
    baseGroup.add(reefBaseMesh);

    const holdfastGeo = makeSmoothBlob(0.16 * S, { wSeg: 12, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.25, scaleY: 0.56, scaleZ: 1.15 });
    const holdfastMesh = markNamedPart(makeMesh('coral_holdfast_collar', holdfastGeo, matCoral));
    holdfastMesh.position.set(0.02 * S, L.holdfastY, 0.01 * S);
    baseGroup.add(holdfastMesh);

    const pebbleGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.05 });
    const pebbleSpots = [
        [0.30 * S, 0.045 * S, 0.18 * S, 0.92, 0.4],
        [-0.28 * S, 0.042 * S, -0.18 * S, 0.85, 1.8],
        [0.18 * S, 0.048 * S, -0.26 * S, 1.05, 2.7],
        [-0.08 * S, 0.040 * S, 0.30 * S, 0.78, 0.9]
    ];
    for (let i = 0; i < pebbleSpots.length; i++) {
        const [px, py, pz, ps, ry] = pebbleSpots[i];
        const peb = makeMesh(`reef_pebble_${i + 1}`, pebbleGeo, matStone);
        peb.position.set(px, py, pz);
        peb.scale.setScalar(ps);
        peb.rotation.set((rand() - 0.5) * 0.12, ry, (rand() - 0.5) * 0.12);
        baseGroup.add(peb);
    }
    pebbleGeo.dispose();

    const tipCapGeo = makeSmoothBlob(L.rTipCap, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 1.22, scaleZ: 1.0 });
    const polypGeo = makeSmoothBlob(L.rPolyp, { wSeg: 6, hSeg: 5, amp: 0.10, scaleX: 1.08, scaleY: 0.92, scaleZ: 1.08 });

    const lerpPt = (a, b, t) => [
        a[0] + (b[0] - a[0]) * t,
        a[1] + (b[1] - a[1]) * t,
        a[2] + (b[2] - a[2]) * t
    ];

    const addCoralBranch = (name, pts, radii, tipScale, addPolypAtMid) => {
        const geo = makeTaperedTube(pts, radii, 12, 8, { profile: 'round', capEnds: true });
        const mesh = makeMesh(name, geo, matCoral);
        coralGroup.add(mesh);

        const endPt = pts[pts.length - 1];
        const prevPt = pts[pts.length - 2];
        const dir = new THREE.Vector3(endPt[0] - prevPt[0], endPt[1] - prevPt[1], endPt[2] - prevPt[2]).normalize();
        const tip = makeMesh(`${name}_tip`, tipCapGeo, matCoralTip);
        tip.position.set(endPt[0] - dir.x * 0.008 * S, endPt[1] - dir.y * 0.008 * S, endPt[2] - dir.z * 0.008 * S);
        tip.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        tip.scale.setScalar(tipScale);
        coralGroup.add(tip);

        if (addPolypAtMid && pts.length >= 3) {
            const mp = pts[1];
            const perp = new THREE.Vector3(-dir.z, 0.25, dir.x).normalize();
            const rMid = Array.isArray(radii) ? radii[1] : radii;
            const polyp = makeMesh(`${name}_polyp`, polypGeo, matPolypGlow, false);
            polyp.position.set(mp[0] + perp.x * (rMid * 0.82), mp[1] + perp.y * (rMid * 0.35), mp[2] + perp.z * (rMid * 0.82));
            coralGroup.add(polyp);
        }
        return mesh;
    };

    const H = L.branchHeight;
    const primaryDefs = [
        {
            name: 'staghorn_trunk_hero',
            pts: [
                [0.02 * S, 0.12 * S, 0.01 * S],
                [0.05 * S, 0.14 * S + H * 0.34, 0.03 * S],
                [0.09 * S, 0.16 * S + H * 0.68, 0.05 * S],
                [L.heroTipX, L.heroTipY, L.heroTipZ]
            ],
            radii: [L.rTrunkBase, L.rTrunkMid * 1.06, L.rTrunkMid * 0.78, L.rTrunkTip],
            tipScale: 1.08,
            forks: [
                { t: 0.42, dx: 0.22 * S, dy: H * 0.34, dz: 0.14 * S, minTier: 0 },
                { t: 0.62, dx: -0.18 * S, dy: H * 0.28, dz: 0.16 * S, minTier: 0 },
                { t: 0.76, dx: 0.14 * S, dy: H * 0.22, dz: -0.12 * S, minTier: 1 }
            ]
        },
        {
            name: 'staghorn_trunk_left',
            pts: [
                [-0.04 * S, 0.12 * S, 0.02 * S],
                [-0.14 * S, 0.14 * S + H * 0.28, 0.08 * S],
                [-0.24 * S, 0.15 * S + H * 0.56, 0.12 * S],
                [-0.29 * S, 0.16 * S + H * 0.80, 0.14 * S]
            ],
            radii: [L.rTrunkBase * 0.88, L.rTrunkMid * 0.94, L.rTrunkMid * 0.72, L.rTrunkTip * 0.92],
            tipScale: 0.96,
            forks: [
                { t: 0.48, dx: -0.16 * S, dy: H * 0.28, dz: -0.12 * S, minTier: 0 },
                { t: 0.70, dx: 0.12 * S, dy: H * 0.22, dz: 0.14 * S, minTier: 1 },
                { t: 0.56, dx: -0.12 * S, dy: H * 0.24, dz: 0.16 * S, minTier: 2 }
            ]
        },
        {
            name: 'staghorn_trunk_right',
            pts: [
                [0.08 * S, 0.11 * S, -0.02 * S],
                [0.20 * S, 0.14 * S + H * 0.26, -0.06 * S],
                [0.31 * S, 0.15 * S + H * 0.52, -0.08 * S],
                [0.36 * S, 0.16 * S + H * 0.72, -0.04 * S]
            ],
            radii: [L.rTrunkBase * 0.84, L.rTrunkMid * 0.88, L.rTrunkMid * 0.68, L.rTrunkTip * 0.90],
            tipScale: 0.94,
            forks: [
                { t: 0.46, dx: 0.15 * S, dy: H * 0.26, dz: 0.16 * S, minTier: 0 },
                { t: 0.66, dx: -0.08 * S, dy: H * 0.22, dz: -0.16 * S, minTier: 1 },
                { t: 0.54, dx: 0.18 * S, dy: H * 0.20, dz: -0.10 * S, minTier: 2 }
            ]
        },
        {
            name: 'staghorn_trunk_back',
            pts: [
                [0.01 * S, 0.12 * S, -0.06 * S],
                [-0.04 * S, 0.14 * S + H * 0.26, -0.18 * S],
                [-0.08 * S, 0.15 * S + H * 0.52, -0.27 * S],
                [-0.06 * S, 0.16 * S + H * 0.74, -0.31 * S]
            ],
            radii: [L.rTrunkBase * 0.80, L.rTrunkMid * 0.86, L.rTrunkMid * 0.66, L.rTrunkTip * 0.88],
            tipScale: 0.92,
            forks: [
                { t: 0.50, dx: 0.16 * S, dy: H * 0.24, dz: -0.12 * S, minTier: 1 },
                { t: 0.68, dx: -0.14 * S, dy: H * 0.20, dz: -0.08 * S, minTier: 1 },
                { t: 0.42, dx: -0.16 * S, dy: H * 0.22, dz: 0.08 * S, minTier: 2 }
            ]
        }
    ];

    if (L.densityTier >= 1) {
        primaryDefs.push({
            name: 'staghorn_trunk_front_low',
            pts: [
                [0.03 * S, 0.11 * S, 0.07 * S],
                [0.09 * S, 0.13 * S + H * 0.20, 0.20 * S],
                [0.14 * S, 0.14 * S + H * 0.40, 0.28 * S],
                [0.16 * S, 0.15 * S + H * 0.56, 0.30 * S]
            ],
            radii: [L.rTrunkBase * 0.72, L.rTrunkMid * 0.76, L.rTrunkMid * 0.58, L.rTrunkTip * 0.82],
            tipScale: 0.86,
            forks: [
                { t: 0.52, dx: -0.14 * S, dy: H * 0.20, dz: 0.10 * S, minTier: 1 },
                { t: 0.64, dx: 0.12 * S, dy: H * 0.18, dz: 0.08 * S, minTier: 2 }
            ]
        });
    }

    for (let bi = 0; bi < primaryDefs.length; bi++) {
        const def = primaryDefs[bi];
        const mainMesh = addCoralBranch(def.name, def.pts, def.radii, def.tipScale, true);
        if (bi === 0) markNamedPart(mainMesh);

        for (let fi = 0; fi < def.forks.length; fi++) {
            const fk = def.forks[fi];
            if (L.densityTier < fk.minTier) continue;
            const segIdx = fk.t < 0.5 ? 0 : 1;
            const localT = fk.t < 0.5 ? fk.t * 2 : (fk.t - 0.5) * 2;
            const origin = lerpPt(def.pts[segIdx], def.pts[segIdx + 1], localT);
            const mid = [
                origin[0] + fk.dx * 0.58,
                origin[1] + fk.dy * 0.52,
                origin[2] + fk.dz * 0.58
            ];
            const tip = [
                origin[0] + fk.dx,
                origin[1] + fk.dy,
                origin[2] + fk.dz
            ];
            addCoralBranch(
                `${def.name}_fork_${fi + 1}`,
                [origin, mid, tip],
                [L.rForkBase, L.rForkBase * 0.74, L.rForkTip],
                0.82,
                fi === 0
            );

            if (L.densityTier >= 2 && fi === 0) {
                const subStart = mid;
                const subMid = [
                    subStart[0] + fk.dx * 0.24 - fk.dz * 0.26,
                    subStart[1] + fk.dy * 0.42,
                    subStart[2] + fk.dz * 0.24 + fk.dx * 0.26
                ];
                const subTip = [
                    subMid[0] + fk.dx * 0.14 - fk.dz * 0.18,
                    subMid[1] + fk.dy * 0.34,
                    subMid[2] + fk.dz * 0.14 + fk.dx * 0.18
                ];
                addCoralBranch(
                    `${def.name}_subfork_${fi + 1}`,
                    [subStart, subMid, subTip],
                    [L.rForkBase * 0.72, L.rForkTip * 1.05, L.rForkTip * 0.84],
                    0.72,
                    false
                );
            }
        }
    }

    if (hasReefCluster) {
        const spongeSpecs = [
            { name: 'reef_tube_sponge_1', pos: [-0.24 * S, 0.10 * S, 0.15 * S], h: 0.22 * S, r: 0.056 * S, tiltX: 0.14, tiltZ: 0.16 },
            { name: 'reef_tube_sponge_2', pos: [-0.30 * S, 0.09 * S, 0.06 * S], h: 0.16 * S, r: 0.044 * S, tiltX: -0.08, tiltZ: 0.24 },
            { name: 'reef_tube_sponge_3', pos: [-0.18 * S, 0.11 * S, 0.22 * S], h: 0.13 * S, r: 0.038 * S, tiltX: 0.22, tiltZ: 0.06 }
        ];
        for (let si = 0; si < spongeSpecs.length; si++) {
            const sp = spongeSpecs[si];
            const profile = [
                [0, 0],
                [sp.r * 0.84, 0],
                [sp.r * 1.06, sp.h * 0.38],
                [sp.r * 0.96, sp.h * 0.84],
                [sp.r * 1.08, sp.h * 0.96],
                [sp.r * 0.62, sp.h],
                [sp.r * 0.44, sp.h * 0.72],
                [0, sp.h * 0.72]
            ];
            const spMesh = makeMesh(sp.name, makeLatheProfile(profile, 12), matSponge);
            spMesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
            spMesh.rotation.set(sp.tiltX, si * 1.1, sp.tiltZ);
            if (si === 0) markNamedPart(spMesh);
            baseGroup.add(spMesh);

            if (si === 0) {
                const rimPolyp = makeMesh('reef_sponge_glow_core', polypGeo, matPolypGlow, false);
                rimPolyp.position.set(sp.pos[0] - 0.03 * S, sp.pos[1] + sp.h * 0.86, sp.pos[2] + 0.03 * S);
                rimPolyp.scale.setScalar(1.15);
                baseGroup.add(rimPolyp);
            }
        }

        const shellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.032 * S, 0.014 * S],
            [0.064 * S, 0.048 * S],
            [0.056 * S, 0.092 * S],
            [0.028 * S, 0.132 * S],
            [0, 0.156 * S]
        ], 12));
        const shellMesh = markNamedPart(makeMesh('reef_conch_shell', shellGeo, matShell));
        shellMesh.position.set(0.22 * S, 0.13 * S, 0.18 * S);
        shellMesh.rotation.set(0.82, -0.45, -0.62);
        baseGroup.add(shellMesh);

        const pearlMesh = makeMesh('reef_nacre_pearl', makeSmoothBlob(0.034 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }), matPolypGlow, false);
        pearlMesh.position.set(0.15 * S, 0.145 * S, 0.22 * S);
        baseGroup.add(pearlMesh);

        const kelpSpecs = [
            {
                name: 'reef_kelp_frond_1',
                pts: [
                    [0.24 * S, 0.11 * S, -0.08 * S],
                    [0.32 * S, 0.26 * S, -0.14 * S],
                    [0.37 * S, 0.44 * S, -0.10 * S],
                    [0.42 * S, 0.60 * S, -0.16 * S]
                ]
            },
            {
                name: 'reef_kelp_frond_2',
                pts: [
                    [0.18 * S, 0.11 * S, -0.16 * S],
                    [0.24 * S, 0.24 * S, -0.25 * S],
                    [0.22 * S, 0.39 * S, -0.28 * S],
                    [0.28 * S, 0.50 * S, -0.32 * S]
                ]
            },
            {
                name: 'reef_kelp_frond_3',
                pts: [
                    [-0.14 * S, 0.11 * S, -0.18 * S],
                    [-0.22 * S, 0.23 * S, -0.24 * S],
                    [-0.26 * S, 0.36 * S, -0.20 * S],
                    [-0.30 * S, 0.46 * S, -0.25 * S]
                ]
            }
        ];
        for (const ks of kelpSpecs) {
            const kGeo = makeTaperedTube(ks.pts, [0.024 * S, 0.034 * S, 0.026 * S, 0.006 * S], 10, 6, {
                profile: 'ribbon',
                aspect: 0.24,
                capEnds: true
            });
            baseGroup.add(makeMesh(ks.name, kGeo, matKelp));
        }
    }

    tipCapGeo.dispose();
    polypGeo.dispose();

    addSocket('tile_center', animGroup, [0, L.baseH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [L.heroTipX, L.heroTipY + 0.04 * S, L.heroTipZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status', 'vfx_trail'] });

    addAutoCollider(baseGroup, { name: 'col_reef_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(coralGroup, { name: 'col_staghorn_canopy', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'foliage' });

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