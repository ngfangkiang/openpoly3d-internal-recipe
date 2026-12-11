// Asset: nautilus_spiral_shell | Pack: underwater | OpenPoly3D V1.0 Recipe
// Sculpted logarithmic nautilus spiral shell on a miniature seabed diorama plinth with tiger-stripe ridges, pearlescent chamber, and optional coral/pearl accents.

export const meta = {
    id: 'nautilus_spiral_shell',
    name: 'Nautilus Spiral Shell',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['marine_scatter', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['nautilus', 'shell', 'spiral', 'underwater', 'reef', 'marine', 'fossil', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pearl_tigris', options: ['pearl_tigris', 'amber_fossil', 'abyssal_opal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spiralTurns: { type: 'number', group: 'proportion', default: 2.35, min: 1.85, max: 2.75, step: 0.15 },
        hasReefBaseAndPearls: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pearl Tigris Nautilus', values: { colorway: 'pearl_tigris', accentColor: '', spiralTurns: 2.35, hasReefBaseAndPearls: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Tide Shell', values: { colorway: 'pearl_tigris', accentColor: '', spiralTurns: 1.85, hasReefBaseAndPearls: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Amber Fossil', values: { colorway: 'amber_fossil', accentColor: '', spiralTurns: 2.75, hasReefBaseAndPearls: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Abyssal Biolume', values: { colorway: 'abyssal_opal', accentColor: '#00E5FF', spiralTurns: 2.45, hasReefBaseAndPearls: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Museum Specimen', values: { colorway: 'amber_fossil', accentColor: '#FF9E2C', spiralTurns: 2.15, hasReefBaseAndPearls: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['giant_pearl_clam', 'brain_coral_cluster', 'bioluminescent_anemone', 'sunken_brass_astrolabe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeGroup,
        makeLoftSurface, makeTaperedTube, makeLatheProfile, makeSmoothBlob,
        makeImplicitBlob, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pearl_tigris', 'amber_fossil', 'abyssal_opal'], 'pearl_tigris');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spiralTurns = clamp(options.spiralTurns, 1.85, 2.75, 2.35);
    const hasReefBaseAndPearls = options.hasReefBaseAndPearls !== undefined ? Boolean(options.hasReefBaseAndPearls) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, spiralTurns, hasReefBaseAndPearls, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pearl_tigris: {
            shell: '#F6EBDC', stripe: '#A84E2C', pearl: '#FFF4E8', chamber: '#36231D',
            sand: '#DFC592', stone: '#6F7B86', coral: '#E86F5A', kelp: '#2E7D64',
            brass: '#C99848', glow: '#4CE8FF'
        },
        amber_fossil: {
            shell: '#E8CFA6', stripe: '#7E4B24', pearl: '#F7E3BE', chamber: '#2E1E14',
            sand: '#CCB082', stone: '#686A6E', coral: '#D48A42', kelp: '#486F4E',
            brass: '#B8893E', glow: '#FF9E2C'
        },
        abyssal_opal: {
            shell: '#DCE8F5', stripe: '#3A4E8C', pearl: '#E4F7FF', chamber: '#19223B',
            sand: '#6E8296', stone: '#4B5768', coral: '#B8528C', kelp: '#246B7A',
            brass: '#9EAAC0', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.pearl_tigris;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spiralTurns,
        hasReefBaseAndPearls,
        rPlinth: 0.48 * S,
        plinthH: 0.11 * S,
        rStart: 0.022 * S,
        rEnd: 0.225 * S,
        tubeRatio: 0.58,
        latScale: 0.74,
        radScale: 1.02,
        phiEnd: -1.32,
        umbilicusY: 0.425 * S,
        umbilicusZ: -0.025 * S
    });

    const matShell = makeMat('mat_nautilus_shell', 'organic_skin', {
        color: pal.shell, roughness: 0.40, metalness: 0.04,
        microKind: 'horn_bone', aoMode: 'warm', aoBottom: 0.62
    });
    const matStripe = makeMat('mat_nautilus_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.48, metalness: 0.04,
        microKind: 'horn_bone', aoMode: 'warm'
    });
    const matPearl = makeMat('mat_nautilus_pearl', 'primary_surface', {
        color: pal.pearl, roughness: 0.12, metalness: 0.18,
        clearcoat: 0.82, clearcoatRoughness: 0.10, aoMode: 'warm'
    });
    const matChamber = makeMat('mat_nautilus_chamber', 'stone_mineral', {
        color: pal.chamber, roughness: 0.84, metalness: 0.02
    });
    const matSand = makeMat('mat_seabed_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.02, aoMode: 'warm', aoBottom: 0.56
    });
    const matStone = makeMat('mat_seabed_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03
    });
    const matCoral = makeMat('mat_reef_coral', 'primary_surface', {
        color: pal.coral, roughness: 0.66, metalness: 0.02, aoMode: 'warm'
    });
    const matKelp = makeMat('mat_reef_kelp', 'cloth_accent', {
        color: pal.kelp, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_reef_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_nautilus_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pearl_tigris;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_nautilus_shell) matByName.mat_nautilus_shell.color.set(p.shell);
        if (matByName.mat_nautilus_stripe) matByName.mat_nautilus_stripe.color.set(p.stripe);
        if (matByName.mat_nautilus_pearl) matByName.mat_nautilus_pearl.color.set(p.pearl);
        if (matByName.mat_nautilus_chamber) matByName.mat_nautilus_chamber.color.set(p.chamber);
        if (matByName.mat_seabed_sand) matByName.mat_seabed_sand.color.set(p.sand);
        if (matByName.mat_seabed_stone) matByName.mat_seabed_stone.color.set(p.stone);
        if (matByName.mat_reef_coral) matByName.mat_reef_coral.color.set(p.coral);
        if (matByName.mat_reef_kelp) matByName.mat_reef_kelp.color.set(p.kelp);
        if (matByName.mat_reef_brass) matByName.mat_reef_brass.color.set(p.brass);
        if (matByName.mat_nautilus_glow) {
            matByName.mat_nautilus_glow.color.set(g);
            setDayEmissive(matByName.mat_nautilus_glow, g, 0.20);
            setNightEmissive(matByName.mat_nautilus_glow, g, 1.45);
        }
    });

    // Seabed miniature diorama plinth (watertight lathe)
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.96, L.plinthH * 0.68],
        [L.rPlinth * 0.80, L.plinthH * 0.94],
        [L.rPlinth * 0.36, L.plinthH * 1.04],
        [0, L.plinthH * 1.02]
    ];
    const plinthMesh = markNamedPart(makeMesh('seabed_sand_plinth', makeLatheProfile(plinthProfile, lodSeg(24, 14), [1.04, 1.0, 0.96]), matSand));
    animGroup.add(plinthMesh);

    const rimProfile = [
        [0, 0.004 * S],
        [L.rPlinth * 1.02, 0.004 * S],
        [L.rPlinth * 1.03, L.plinthH * 0.22],
        [L.rPlinth * 0.98, L.plinthH * 0.34],
        [0, L.plinthH * 0.34]
    ];
    const stoneBed = makeMesh('seabed_stone_bed', makeLatheProfile(rimProfile, lodSeg(18, 12), [1.04, 1.0, 0.96]), matStone);
    animGroup.add(stoneBed);

    // Shell assembly group (slight natural yaw/roll for hero asymmetry)
    const shellGroup = makeGroup('nautilus_shell_group');
    shellGroup.position.set(-0.02 * S, 0, 0.01 * S);
    shellGroup.rotation.set(0.03, 0.14, -0.07);
    animGroup.add(shellGroup);

    const thetaMax = L.spiralTurns * Math.PI * 2;
    const growthB = Math.log(L.rEnd / L.rStart) / thetaMax;

    function evalSpiral(t) {
        const theta = t * thetaMax;
        const phi = theta - thetaMax + L.phiEnd;
        const rCenter = L.rStart * Math.exp(growthB * theta);
        const rTube = rCenter * L.tubeRatio;
        const sinP = Math.sin(phi);
        const cosP = Math.cos(phi);
        const py = L.umbilicusY + rCenter * sinP;
        const pz = L.umbilicusZ + rCenter * cosP;
        const dy = growthB * sinP + cosP;
        const dz = growthB * cosP - sinP;
        const tLen = Math.hypot(dy, dz) || 1;
        return {
            pos: [0, py, pz],
            phi, rCenter, rTube,
            rx: rTube * L.latScale,
            ry: rTube * L.radScale,
            outDir: [0, sinP, cosP],
            tanDir: [0, dy / tLen, dz / tLen]
        };
    }

    const pathSteps = lodSeg(48, 26);
    const spiralPath = [];
    const spiralStations = [];
    for (let i = 0; i <= pathSteps; i++) {
        const t = i / pathSteps;
        const st = evalSpiral(t);
        spiralPath.push(st.pos);
        spiralStations.push({ t, profile: 'circle', scaleX: st.rx, scaleY: st.ry });
    }
    const shellGeo = makeLoftSurface(spiralPath, spiralStations, {
        tubularSeg: pathSteps, radialSeg: lodSeg(20, 12),
        normalHint: [1, 0, 0], smoothCapNormals: true
    });
    const shellMesh = markNamedPart(makeMesh('nautilus_shell_body', shellGeo, matShell));
    shellGroup.add(shellMesh);

    // Sculpted dorsal keel crest along outer whorl for sharp top-down & back-3/4 silhouette
    const keelPts = [];
    const keelRadii = [];
    const keelSteps = lodSeg(22, 12);
    for (let i = 0; i <= keelSteps; i++) {
        const u = i / keelSteps;
        const t = 0.56 + u * 0.43;
        const st = evalSpiral(t);
        keelPts.push([
            0,
            st.pos[1] + st.outDir[1] * (st.ry * 0.96),
            st.pos[2] + st.outDir[2] * (st.ry * 0.96)
        ]);
        keelRadii.push((0.008 + u * 0.012) * S);
    }
    const keelMesh = makeMesh('nautilus_dorsal_keel', makeTaperedTube(keelPts, keelRadii, keelSteps, 8, { profile: 'd_trim', normalHint: [1, 0, 0] }), matStripe);
    shellGroup.add(keelMesh);

    // 8 curved tiger-stripe flame ridges wrapping across the outer whorl
    const ribCount = 8;
    for (let r = 0; r < ribCount; r++) {
        const t = 0.60 + (r / (ribCount - 1)) * 0.35;
        const st = evalSpiral(t);
        const arcPts = [];
        const arcRadii = [];
        const arcSteps = 12;
        for (let k = 0; k <= arcSteps; k++) {
            const frac = k / arcSteps;
            const ang = (frac - 0.5) * Math.PI * 1.48;
            const x = st.rx * 0.985 * Math.sin(ang);
            const radOff = st.ry * 0.985 * Math.cos(ang);
            const flameSweep = Math.sin(ang * 2.0) * st.ry * 0.16;
            arcPts.push([
                x,
                st.pos[1] + st.outDir[1] * radOff + st.tanDir[1] * flameSweep,
                st.pos[2] + st.outDir[2] * radOff + st.tanDir[2] * flameSweep
            ]);
            const taperEnd = Math.sin(frac * Math.PI);
            arcRadii.push((0.0045 + taperEnd * 0.0075) * S * (0.72 + 0.28 * (r / ribCount)));
        }
        const ribMesh = makeMesh(`nautilus_rib_${r + 1}`, makeTaperedTube(arcPts, arcRadii, arcSteps, 7), matStripe);
        shellGroup.add(ribMesh);
    }

    // Pearlescent rolled aperture lip & recessed living chamber
    const mouth = evalSpiral(1.0);
    const lipPts = [];
    const lipSegs = lodSeg(20, 12);
    for (let k = 0; k < lipSegs; k++) {
        const ang = (k / lipSegs) * Math.PI * 2;
        const x = mouth.rx * 1.02 * Math.sin(ang);
        const radOff = mouth.ry * 1.02 * Math.cos(ang);
        lipPts.push([
            x,
            mouth.pos[1] + mouth.outDir[1] * radOff + mouth.tanDir[1] * (0.008 * S),
            mouth.pos[2] + mouth.outDir[2] * radOff + mouth.tanDir[2] * (0.008 * S)
        ]);
    }
    const apertureLip = markNamedPart(makeMesh('nautilus_aperture_lip', makeTaperedTube(lipPts, 0.017 * S, lipSegs, 10, { closed: true }), matPearl));
    shellGroup.add(apertureLip);

    const pitchMouth = Math.atan2(mouth.tanDir[1], mouth.tanDir[2]);
    const chamberGeo = makeLatheProfile([
        [0, -0.06 * S],
        [mouth.rx * 0.92, -0.045 * S],
        [mouth.rx * 0.94, 0.015 * S],
        [0, 0.015 * S]
    ], lodSeg(18, 12), [1.0, 1.0, mouth.ry / mouth.rx]);
    const chamberMesh = makeMesh('nautilus_chamber_cavity', chamberGeo, matChamber);
    chamberMesh.position.set(
        0,
        mouth.pos[1] - mouth.tanDir[1] * (0.012 * S),
        mouth.pos[2] - mouth.tanDir[2] * (0.012 * S)
    );
    chamberMesh.rotation.x = Math.PI * 0.5 - pitchMouth;
    shellGroup.add(chamberMesh);

    const septumGeo = makeLatheProfile([
        [0, -0.022 * S],
        [mouth.rx * 0.68, -0.012 * S],
        [mouth.rx * 0.78, 0.004 * S],
        [0, 0.006 * S]
    ], lodSeg(16, 10), [1.0, 1.0, mouth.ry / mouth.rx]);
    const septumMesh = markNamedPart(makeMesh('nautilus_inner_septum', septumGeo, matPearl));
    septumMesh.position.set(
        0,
        mouth.pos[1] + mouth.tanDir[1] * (0.002 * S),
        mouth.pos[2] + mouth.tanDir[2] * (0.002 * S)
    );
    septumMesh.rotation.x = Math.PI * 0.5 - pitchMouth;
    shellGroup.add(septumMesh);

    const siphuncleCore = markNamedPart(makeMesh('nautilus_siphuncle_glow', makeSmoothBlob(0.026 * S, { wSeg: 12, hSeg: 10, amp: 0.04 }), matGlow, false));
    siphuncleCore.position.set(
        0,
        mouth.pos[1] + mouth.tanDir[1] * (0.014 * S),
        mouth.pos[2] + mouth.tanDir[2] * (0.014 * S)
    );
    shellGroup.add(siphuncleCore);

    // Twin sculpted umbilicus callus bosses on ±X spiral centers
    const umbProfile = [
        [0, 0],
        [0.088 * S, 0],
        [0.092 * S, 0.016 * S],
        [0.068 * S, 0.036 * S],
        [0.028 * S, 0.048 * S],
        [0, 0.050 * S]
    ];
    const umbGeo = bakeConvexEdgeHighlight(makeLatheProfile(umbProfile, lodSeg(16, 10)));
    for (const sgn of [-1, 1]) {
        const umb = markNamedPart(makeMesh(`nautilus_umbilicus_${sgn > 0 ? 'l' : 'r'}`, umbGeo, matChamber));
        umb.position.set(sgn * (0.052 * S), L.umbilicusY, L.umbilicusZ);
        umb.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        shellGroup.add(umb);
    }
    umbGeo.dispose();

    // Grounded sea pebbles (always present, clamped inside plinth)
    const pebbleDefs = [
        { x: 0.24 * S, z: 0.16 * S, r: 0.048 * S, sx: 1.25, sy: 0.65, sz: 1.05 },
        { x: -0.26 * S, z: 0.14 * S, r: 0.042 * S, sx: 1.15, sy: 0.62, sz: 1.22 },
        { x: 0.16 * S, z: -0.26 * S, r: 0.052 * S, sx: 1.30, sy: 0.68, sz: 0.95 }
    ];
    for (let i = 0; i < pebbleDefs.length; i++) {
        const pb = pebbleDefs[i];
        const pGeo = makeSmoothBlob(pb.r, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: pb.sx, scaleY: pb.sy, scaleZ: pb.sz, seed: 100 + i * 17 });
        const pMesh = makeMesh(`seabed_pebble_${i + 1}`, pGeo, matStone);
        pMesh.position.set(pb.x, L.plinthH * 0.86, pb.z);
        pMesh.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(pMesh);
    }

    // Optional rich reef coral, pearls, kelp, barnacles & sunken compass medallion
    if (L.hasReefBaseAndPearls) {
        const coralGeo = makeImplicitBlob([
            { op: 'add', a: [0, 0, 0], b: [-0.04 * S, 0.15 * S, -0.02 * S], r: [0.055 * S, 0.036 * S] },
            { op: 'add', a: [-0.02 * S, 0.08 * S, -0.01 * S], b: [-0.11 * S, 0.19 * S, 0.04 * S], r: [0.036 * S, 0.024 * S] },
            { op: 'add', a: [-0.01 * S, 0.07 * S, -0.02 * S], b: [0.05 * S, 0.17 * S, -0.08 * S], r: [0.034 * S, 0.022 * S] },
            { op: 'sub', pos: [-0.05 * S, 0.11 * S, 0.02 * S], r: 0.016 * S },
            { op: 'sub', pos: [0.02 * S, 0.12 * S, -0.05 * S], r: 0.015 * S }
        ], { resolution: lodSeg(18, 12), blend: 0.028 * S, noiseAmp: 0.008 * S, creaseAO: 0.35, seed: 42 });
        const coralMesh = markNamedPart(makeMesh('reef_coral_cluster', coralGeo, matCoral));
        coralMesh.position.set(-0.24 * S, L.plinthH * 0.78, -0.15 * S);
        animGroup.add(coralMesh);

        // Two swaying vinyl kelp fronds on rear-left (+X, -Z) for balanced silhouette
        const kelpSpecs = [
            { name: 'reef_kelp_1', base: [0.24 * S, L.plinthH * 0.78, -0.14 * S], tip: [0.31 * S, L.plinthH + 0.28 * S, -0.22 * S], mid: [0.21 * S, L.plinthH + 0.14 * S, -0.19 * S], r: 0.022 * S },
            { name: 'reef_kelp_2', base: [0.19 * S, L.plinthH * 0.78, -0.21 * S], tip: [0.24 * S, L.plinthH + 0.21 * S, -0.30 * S], mid: [0.25 * S, L.plinthH + 0.11 * S, -0.25 * S], r: 0.018 * S }
        ];
        for (const ks of kelpSpecs) {
            const kGeo = makeTaperedTube([ks.base, ks.mid, ks.tip], [ks.r, ks.r * 1.15, ks.r * 0.25], 12, 8, { profile: 'ribbon', aspect: 0.28, normalHint: [0, 0, 1] });
            animGroup.add(makeMesh(ks.name, kGeo, matKelp));
        }

        // Nestled glossy pearls near front aperture (+Z, +X)
        const pearlDefs = [
            { name: 'reef_pearl_hero', x: 0.13 * S, z: 0.28 * S, r: 0.042 * S, mat: matPearl },
            { name: 'reef_pearl_small_1', x: 0.20 * S, z: 0.24 * S, r: 0.026 * S, mat: matGlow },
            { name: 'reef_pearl_small_2', x: 0.07 * S, z: 0.31 * S, r: 0.024 * S, mat: matPearl }
        ];
        for (const pd of pearlDefs) {
            const pm = markNamedPart(makeMesh(pd.name, makeSmoothBlob(pd.r, { wSeg: 12, hSeg: 10, amp: 0.02 }), pd.mat));
            pm.position.set(pd.x, L.plinthH * 0.86 + pd.r * 0.62, pd.z);
            animGroup.add(pm);
        }

        // 3 sculpted volcano barnacles on lower rear flank of shell (back-3/4 storytelling)
        const barnProfile = [
            [0, 0],
            [0.026 * S, 0],
            [0.022 * S, 0.016 * S],
            [0.014 * S, 0.024 * S],
            [0.008 * S, 0.016 * S],
            [0, 0.014 * S]
        ];
        const barnGeo = makeLatheProfile(barnProfile, 10);
        for (let b = 0; b < 3; b++) {
            const stB = evalSpiral(0.66 + b * 0.045);
            const bMesh = makeMesh(`shell_barnacle_${b + 1}`, barnGeo, matStone);
            const sideSign = b % 2 === 0 ? -1 : 1;
            bMesh.position.set(
                sideSign * stB.rx * 0.72,
                stB.pos[1] + stB.outDir[1] * (stB.ry * 0.58),
                stB.pos[2] + stB.outDir[2] * (stB.ry * 0.58)
            );
            bMesh.rotation.set(0.5 * b, sideSign * 0.4, -sideSign * 0.95);
            shellGroup.add(bMesh);
        }
        barnGeo.dispose();

        // Sunken brass maritime compass medallion embedded on front-left sand
        const discGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.088 * S, 0],
            [0.088 * S, 0.020 * S],
            [0.080 * S, 0.026 * S],
            [0, 0.026 * S]
        ], lodSeg(18, 12)));
        const compassDisc = markNamedPart(makeMesh('reef_compass_disc', discGeo, matBrass));
        compassDisc.position.set(-0.20 * S, L.plinthH * 0.88, 0.25 * S);
        compassDisc.rotation.set(0.18, 0.35, -0.08);
        animGroup.add(compassDisc);

        const compassDecalMat = makeCanvasDecal('mat_reef_compass_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
                bgColor: '#2B3746', primaryColor: pal.brass, accentColor: glowHex
            });
        }, { width: 512, height: 512, roughness: 0.32, metalness: 0.28, clipCircle: true });
        mountSurfaceDecal('reef_compass_face', compassDisc, compassDecalMat, [0.145 * S, 0.145 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: compassDisc
        });
    }

    addSocket('tile_center', animGroup, [0, L.plinthH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.umbilicusY + L.rEnd * 0.92, L.umbilicusZ], [0, 0, 0], { accepts: ['pickup', 'vfx_status'] });

    addAutoCollider(plinthMesh, { name: 'col_seabed_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(shellGroup, { name: 'col_nautilus_shell', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}