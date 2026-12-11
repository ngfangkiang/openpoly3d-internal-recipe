// Asset: bioluminescent_coral_arch | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Sculpted porous limestone reef arch with staghorn branches, shelf corals, kelp & bioluminescent spores.

export const meta = {
    id: 'bioluminescent_coral_arch',
    name: 'Bioluminescent Coral Arch',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swim_through_arch', 'bioluminescent_glow', 'equippable_sockets'],
    sceneTags: ['underwater', 'coral', 'arch', 'reef', 'bioluminescent', 'ocean', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_cyan', options: ['abyssal_cyan', 'coral_magenta', 'golden_kelp'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 4.2, min: 3.4, max: 5.0, step: 0.4 },
        archHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.2, step: 0.2 },
        hasAnemoneAndCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Cyan Arch',
            values: { colorway: 'abyssal_cyan', accentColor: '', archSpan: 4.2, archHeight: 3.4, hasAnemoneAndCrystals: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Shallow Reef Gate',
            values: { colorway: 'abyssal_cyan', accentColor: '', archSpan: 3.4, archHeight: 2.8, hasAnemoneAndCrystals: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Crimson Reef',
            values: { colorway: 'coral_magenta', accentColor: '', archSpan: 5.0, archHeight: 4.2, hasAnemoneAndCrystals: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Midnight Bioluminescence',
            values: { colorway: 'abyssal_cyan', accentColor: '#00E5FF', archSpan: 4.2, archHeight: 3.6, hasAnemoneAndCrystals: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Golden Kelp Span',
            values: { colorway: 'golden_kelp', accentColor: '#FF3B6B', archSpan: 4.6, archHeight: 3.0, hasAnemoneAndCrystals: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['glowing_anemone_cluster', 'abyssal_manta_ray', 'sunken_amphora_relic', 'deep_sea_kelp_grove'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile,
        makeTaperedTube, makeImplicitBlob, makeStrutBetween, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_cyan', 'coral_magenta', 'golden_kelp'], 'abyssal_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 3.4, 5.0, 4.2);
    const archHeight = clamp(options.archHeight, 2.8, 4.2, 3.4);
    const hasAnemoneAndCrystals = options.hasAnemoneAndCrystals !== undefined ? Boolean(options.hasAnemoneAndCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, archHeight, hasAnemoneAndCrystals, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        abyssal_cyan: {
            stone: '#5E707D',
            sand: '#C9B996',
            coralPrimary: '#E36B7C',
            coralSecondary: '#6F5899',
            kelp: '#2E7D68',
            shell: '#E8D5C4',
            glow: '#00E5FF'
        },
        coral_magenta: {
            stone: '#586278',
            sand: '#D4BEA0',
            coralPrimary: '#EB6594',
            coralSecondary: '#F29B52',
            kelp: '#2A6F73',
            shell: '#F0DCD0',
            glow: '#FF3B6B'
        },
        golden_kelp: {
            stone: '#66716B',
            sand: '#DFC794',
            coralPrimary: '#E88B4D',
            coralSecondary: '#4E8C7D',
            kelp: '#3D8C4F',
            shell: '#EFE2C8',
            glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthWVal = (archSpan + 1.35) * S;
    const plinthHVal = 0.28 * S;
    const plinthDVal = 3.25 * S;
    const halfSpanVal = archSpan * 0.5 * S;
    const archTopYVal = plinthHVal + archHeight * S;

    const L = strictLayout({
        S,
        plinthW: plinthWVal,
        plinthH: plinthHVal,
        plinthD: plinthDVal,
        halfSpan: halfSpanVal,
        archH: archHeight * S,
        archTopY: archTopYVal,
        rPillarBase: 0.54 * S,
        rArchCrown: 0.36 * S,
        keystoneShiftX: 0.14 * S,
        hasAnemoneAndCrystals: hasAnemoneAndCrystals ? 1 : 0
    });

    const matStone = makeMat('mat_reef_limestone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
    });
    const matSand = makeMat('mat_reef_sand', 'stone_mineral', {
        color: pal.sand,
        roughness: 0.92,
        metalness: 0.01,
        microKind: 'stone'
    });
    const matCoralPrimary = makeMat('mat_coral_primary', 'primary_surface', {
        color: pal.coralPrimary,
        roughness: 0.48,
        metalness: 0.04,
        microKind: 'scales'
    });
    const matCoralSecondary = makeMat('mat_coral_secondary', 'secondary_trim', {
        color: pal.coralSecondary,
        roughness: 0.56,
        metalness: 0.03,
        microKind: 'hide_wrinkle'
    });
    const matKelp = makeMat('mat_kelp_frond', 'cloth_accent', {
        color: pal.kelp,
        roughness: 0.62,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matShell = makeMat('mat_clam_shell', 'organic_skin', {
        color: pal.shell,
        roughness: 0.42,
        metalness: 0.06,
        microKind: 'horn_bone'
    });
    const matBrass = makeMat('mat_abyssal_brass', 'metal_hardware', {
        color: '#C79A4B',
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matSporeGlass = makeMat('mat_spore_glass', 'glass_clear', {
        color: glowHex,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matBioGlow = makeMat('mat_bio_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matBioGlow, { pulseHz: 0.45, pulseAmpRange: [0.82, 1.18] });

    const matMedallion = makeCanvasDecal('mat_reef_medallion', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: '#364A57',
            primaryColor: '#E6BE68',
            accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reef_limestone) matByName.mat_reef_limestone.color.set(p.stone);
        if (matByName.mat_reef_sand) matByName.mat_reef_sand.color.set(p.sand);
        if (matByName.mat_coral_primary) matByName.mat_coral_primary.color.set(p.coralPrimary);
        if (matByName.mat_coral_secondary) matByName.mat_coral_secondary.color.set(p.coralSecondary);
        if (matByName.mat_kelp_frond) matByName.mat_kelp_frond.color.set(p.kelp);
        if (matByName.mat_clam_shell) matByName.mat_clam_shell.color.set(p.shell);
        if (matByName.mat_spore_glass) matByName.mat_spore_glass.color.set(g);
        if (matByName.mat_bio_glow) {
            matByName.mat_bio_glow.color.set(g);
            setDayEmissive(matByName.mat_bio_glow, g, 0.35);
            setNightEmissive(matByName.mat_bio_glow, g, 1.55);
        }
    });

    // Helper evaluating points along the asymmetric organic coral arch centerline
    const evalArchPt = (u) => {
        const theta = Math.PI * (1 - u);
        const cx = Math.cos(theta) * L.halfSpan + Math.sin(theta) * L.keystoneShiftX;
        const cy = L.plinthH - 0.08 * S + Math.sin(theta) * (L.archH - 0.14 * S) + Math.sin(theta * 2) * 0.08 * S;
        const cz = Math.sin(theta * 1.5) * 0.12 * S;
        return [cx, cy, cz];
    };
    const evalArchRadius = (u) => {
        const edgeFactor = Math.abs(u - 0.5) * 2;
        return L.rArchCrown + (L.rPillarBase - L.rArchCrown) * Math.pow(edgeFactor, 1.55);
    };
    const clampPlinthX = (x, margin) => clamp(x, -(L.plinthW * 0.5 - margin), L.plinthW * 0.5 - margin, 0);
    const clampPlinthZ = (z, margin) => clamp(z, -(L.plinthD * 0.5 - margin), L.plinthD * 0.5 - margin, 0);

    // 1. Primary Diorama Seabed Plinth & Sand Terraces
    const plinth = markNamedPart(makeMesh('reef_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.11 * S, 2, 2.4, 0.94), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const sandBed = markNamedPart(makeMesh('reef_sand_bed', makeRoundedBox(L.plinthW - 0.16 * S, 0.10 * S, L.plinthD - 0.16 * S, 0.05 * S, 2, 2.45), matSand));
    sandBed.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(sandBed);

    const moundGeoL = makeSmoothBlob(0.78 * S, { wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.09, scaleX: 1.32, scaleY: 0.44, scaleZ: 1.18, seed: 11 });
    const moundL = makeMesh('reef_sand_mound_l', moundGeoL, matSand);
    moundL.position.set(clampPlinthX(-L.halfSpan * 0.92, 0.85 * S), L.plinthH + 0.06 * S, 0.08 * S);
    animGroup.add(moundL);

    const moundGeoR = makeSmoothBlob(0.74 * S, { wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.10, scaleX: 1.24, scaleY: 0.42, scaleZ: 1.14, seed: 23 });
    const moundR = makeMesh('reef_sand_mound_r', moundGeoR, matSand);
    moundR.position.set(clampPlinthX(L.halfSpan * 0.92, 0.82 * S), L.plinthH + 0.06 * S, -0.06 * S);
    animGroup.add(moundR);

    // 2. Sea-Eroded Porous Coral Limestone Arch via makeImplicitBlob
    const archPrims = [];
    const archSteps = 9;
    for (let i = 0; i < archSteps; i++) {
        const u0 = i / archSteps;
        const u1 = (i + 1) / archSteps;
        archPrims.push({
            op: 'add',
            a: evalArchPt(u0),
            b: evalArchPt(u1),
            r: [evalArchRadius(u0), evalArchRadius(u1)],
            blend: 0.24 * S
        });
    }
    // Root buttress flares on both ends
    archPrims.push(
        { op: 'add', a: [-L.halfSpan - 0.16 * S, L.plinthH + 0.04 * S, 0.22 * S], b: [-L.halfSpan + 0.08 * S, L.plinthH + 0.72 * S, 0.04 * S], r: [0.46 * S, 0.34 * S], blend: 0.22 * S },
        { op: 'add', a: [L.halfSpan + 0.14 * S, L.plinthH + 0.04 * S, -0.20 * S], b: [L.halfSpan - 0.06 * S, L.plinthH + 0.68 * S, 0.02 * S], r: [0.44 * S, 0.32 * S], blend: 0.22 * S }
    );
    // Negative sea-erosion pores
    const pSub1 = evalArchPt(0.18);
    const pSub2 = evalArchPt(0.80);
    const pSub3 = evalArchPt(0.42);
    const pSub4 = evalArchPt(0.60);
    archPrims.push(
        { op: 'sub', pos: [pSub1[0] + 0.18 * S, pSub1[1], pSub1[2] + 0.34 * S], r: 0.22 * S, blend: 0.08 * S },
        { op: 'sub', pos: [pSub2[0] - 0.16 * S, pSub2[1] + 0.06 * S, pSub2[2] - 0.32 * S], r: 0.21 * S, blend: 0.08 * S },
        { op: 'sub', pos: [pSub3[0], pSub3[1] + 0.20 * S, pSub3[2] + 0.28 * S], r: 0.17 * S, blend: 0.07 * S },
        { op: 'sub', pos: [pSub4[0], pSub4[1] - 0.18 * S, pSub4[2] - 0.26 * S], r: 0.18 * S, blend: 0.07 * S }
    );
    const archGeo = makeImplicitBlob(archPrims, { resolution: lodSeg(26, 20), blend: 0.22 * S, noiseAmp: 0.028 * S, noiseFreq: 2.2, creaseAO: 0.28, seed: 7 });
    const archMesh = markNamedPart(makeMesh('coral_arch_core', archGeo, matStone));
    animGroup.add(archMesh);

    // 3. Stepped Shelf Corals (Front + Back 3/4 + Top-Down Silhouette)
    const shelfSpecs = [
        { u: 0.16, dx: -0.24, dy: 0.02, dz: 0.32, r: 0.44, sx: 1.35, sy: 0.30, sz: 1.15, tiltZ: 0.16, mat: matCoralPrimary },
        { u: 0.23, dx: -0.18, dy: 0.05, dz: 0.26, r: 0.34, sx: 1.25, sy: 0.28, sz: 1.10, tiltZ: 0.12, mat: matCoralSecondary },
        { u: 0.28, dx: -0.22, dy: 0.04, dz: -0.28, r: 0.38, sx: 1.30, sy: 0.30, sz: 1.12, tiltZ: 0.10, mat: matCoralPrimary },
        { u: 0.74, dx: 0.22, dy: 0.02, dz: 0.28, r: 0.36, sx: 1.28, sy: 0.29, sz: 1.08, tiltZ: -0.14, mat: matCoralSecondary },
        { u: 0.84, dx: 0.24, dy: 0.00, dz: -0.30, r: 0.42, sx: 1.32, sy: 0.30, sz: 1.15, tiltZ: -0.18, mat: matCoralPrimary },
        { u: 0.47, dx: -0.04, dy: 0.28, dz: -0.14, r: 0.34, sx: 1.40, sy: 0.26, sz: 1.05, tiltZ: 0.06, mat: matCoralSecondary }
    ];
    for (const [si, sf] of shelfSpecs.entries()) {
        const pt = evalArchPt(sf.u);
        const sGeo = makeSmoothBlob(sf.r * S, { wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.12, scaleX: sf.sx, scaleY: sf.sy, scaleZ: sf.sz, seed: 30 + si });
        const sMesh = makeMesh(`shelf_coral_${si + 1}`, sGeo, sf.mat);
        sMesh.position.set(pt[0] + sf.dx * S, pt[1] + sf.dy * S, pt[2] + sf.dz * S);
        sMesh.rotation.set((rand() - 0.5) * 0.10, (rand() - 0.5) * 0.35, sf.tiltZ);
        animGroup.add(sMesh);
    }

    // 4. Branching Staghorn Coral Spires with Glowing Polyp Tips (Hero Asymmetry)
    const staghornSpecs = [
        { name: 'staghorn_crown_main', u: 0.58, mat: matCoralPrimary, branches: [
            { pts: [[0, -0.08, 0], [0.12, 0.34, 0.08], [0.28, 0.74, 0.14], [0.40, 1.04, 0.12]], r: [0.12, 0.09, 0.065, 0.042] },
            { pts: [[0.10, 0.30, 0.07], [-0.14, 0.62, 0.18], [-0.24, 0.90, 0.22]], r: [0.08, 0.058, 0.038] },
            { pts: [[0.20, 0.54, 0.11], [0.46, 0.76, -0.08], [0.58, 0.96, -0.14]], r: [0.07, 0.052, 0.036] }
        ] },
        { name: 'staghorn_left_shoulder', u: 0.31, mat: matCoralSecondary, branches: [
            { pts: [[0, -0.08, 0], [-0.22, 0.28, 0.10], [-0.42, 0.62, 0.16]], r: [0.10, 0.072, 0.042] },
            { pts: [[-0.18, 0.24, 0.08], [-0.08, 0.54, -0.12], [-0.14, 0.78, -0.18]], r: [0.075, 0.055, 0.036] }
        ] },
        { name: 'staghorn_right_back', u: 0.76, mat: matCoralPrimary, branches: [
            { pts: [[0, -0.08, 0], [0.24, 0.26, -0.14], [0.44, 0.56, -0.24]], r: [0.095, 0.068, 0.04] },
            { pts: [[0.20, 0.22, -0.12], [0.10, 0.50, -0.28], [0.16, 0.72, -0.34]], r: [0.07, 0.05, 0.034] }
        ] }
    ];
    const tipBulbGeo = makeSmoothBlob(0.058 * S, { wSeg: 8, hSeg: 6, amp: 0.08, seed: 51 });
    for (const st of staghornSpecs) {
        const base = evalArchPt(st.u);
        const rHost = evalArchRadius(st.u);
        for (const [bi, br] of st.branches.entries()) {
            const worldPts = br.pts.map(([px, py, pz]) => [
                base[0] + px * S,
                base[1] + rHost * 0.62 + py * S,
                base[2] + pz * S
            ]);
            const radii = br.r.map((rv) => rv * S);
            const bGeo = makeTaperedTube(worldPts, radii, lodSeg(12, 8), lodSeg(8, 6));
            const bMesh = makeMesh(`${st.name}_${bi + 1}`, bGeo, st.mat);
            if (bi === 0) markNamedPart(bMesh);
            animGroup.add(bMesh);

            const tipPt = worldPts[worldPts.length - 1];
            const tipMesh = makeMesh(`${st.name}_tip_${bi + 1}`, tipBulbGeo, matBioGlow, false);
            tipMesh.position.set(tipPt[0], tipPt[1], tipPt[2]);
            animGroup.add(tipMesh);
        }
    }
    tipBulbGeo.dispose();

    // 5. Watertight Organ-Pipe Coral Clusters (Back-3/4 & Plinth Anchors)
    const pipeProfile = [
        [0, 0],
        [0.10 * S, 0],
        [0.11 * S, 0.14 * S],
        [0.095 * S, 0.42 * S],
        [0.125 * S, 0.56 * S],
        [0.105 * S, 0.60 * S],
        [0.068 * S, 0.57 * S],
        [0, 0.50 * S]
    ];
    const pipeGeo = makeLatheProfile(pipeProfile, lodSeg(12, 8));
    const pipeClusters = [
        { x: clampPlinthX(-L.halfSpan * 0.66, 0.45 * S), z: clampPlinthZ(-0.62 * S, 0.40 * S), count: 3 },
        { x: clampPlinthX(L.halfSpan * 0.64, 0.45 * S), z: clampPlinthZ(0.64 * S, 0.40 * S), count: 3 }
    ];
    for (const [ci, cl] of pipeClusters.entries()) {
        for (let k = 0; k < cl.count; k++) {
            const ang = (k / cl.count) * Math.PI * 2 + ci * 0.7;
            const pipeMesh = makeMesh(`organ_pipe_${ci + 1}_${k + 1}`, pipeGeo, k % 2 === 0 ? matCoralSecondary : matCoralPrimary);
            pipeMesh.position.set(cl.x + Math.cos(ang) * 0.14 * S, L.plinthH + 0.01 * S, cl.z + Math.sin(ang) * 0.14 * S);
            pipeMesh.scale.set(0.85 + k * 0.12, 0.78 + (k % 2) * 0.34, 0.85 + k * 0.12);
            pipeMesh.rotation.set((rand() - 0.5) * 0.12, ang, (rand() - 0.5) * 0.12);
            animGroup.add(pipeMesh);
        }
    }
    pipeGeo.dispose();

    // 6. Swaying Ribbon Kelp Fronds on Both Flanks
    const kelpSpecs = [
        { x: clampPlinthX(-L.halfSpan - 0.32 * S, 0.35 * S), z: clampPlinthZ(-0.48 * S, 0.35 * S), h: 1.45, leanX: -0.18, leanZ: -0.14 },
        { x: clampPlinthX(-L.halfSpan - 0.18 * S, 0.35 * S), z: clampPlinthZ(-0.66 * S, 0.35 * S), h: 1.12, leanX: -0.06, leanZ: -0.22 },
        { x: clampPlinthX(L.halfSpan + 0.28 * S, 0.35 * S), z: clampPlinthZ(-0.42 * S, 0.35 * S), h: 1.38, leanX: 0.20, leanZ: -0.10 },
        { x: clampPlinthX(L.halfSpan + 0.12 * S, 0.35 * S), z: clampPlinthZ(0.56 * S, 0.35 * S), h: 1.04, leanX: 0.14, leanZ: 0.16 }
    ];
    for (const [ki, kp] of kelpSpecs.entries()) {
        const kh = kp.h * S;
        const pts = [
            [kp.x, L.plinthH - 0.02 * S, kp.z],
            [kp.x + kp.leanX * 0.35 * S, L.plinthH + kh * 0.35, kp.z + kp.leanZ * 0.35 * S + 0.08 * S],
            [kp.x + kp.leanX * 0.75 * S, L.plinthH + kh * 0.70, kp.z + kp.leanZ * 0.75 * S - 0.08 * S],
            [kp.x + kp.leanX * S, L.plinthH + kh, kp.z + kp.leanZ * S + 0.06 * S]
        ];
        const kGeo = makeTaperedTube(pts, [0.055 * S, 0.095 * S, 0.080 * S, 0.028 * S], lodSeg(14, 10), 6, {
            profile: 'ribbon',
            aspect: 0.28,
            normalHint: [0, 0, 1]
        });
        const kMesh = makeMesh(`kelp_frond_${ki + 1}`, kGeo, matKelp);
        if (ki === 0) markNamedPart(kMesh);
        animGroup.add(kMesh);
    }

    // 7. Sea-Worn Stepping Stones Through the Arch Passage
    const stepStoneGeo = makeRoundedBox(0.76 * S, 0.11 * S, 0.56 * S, 0.045 * S, 2, 2.35);
    for (const [si, sx, sz, syRot] of [
        [1, -0.08 * S, clampPlinthZ(0.88 * S, 0.42 * S), 0.14],
        [2, 0.06 * S, 0.04 * S, -0.18],
        [3, -0.04 * S, clampPlinthZ(-0.84 * S, 0.42 * S), 0.10]
    ]) {
        const stMesh = makeMesh(`reef_step_stone_${si}`, stepStoneGeo, matStone);
        stMesh.position.set(sx, L.plinthH + 0.05 * S, sz);
        stMesh.rotation.set((rand() - 0.5) * 0.04, syRot, (rand() - 0.5) * 0.04);
        animGroup.add(stMesh);
    }
    stepStoneGeo.dispose();

    // 8. Sunken Maritime Compass Medallion (512px Canvas Decal on Left Buttress)
    const medAnchor = evalArchPt(0.11);
    const medHost = markNamedPart(makeMesh('reef_medallion_stone', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.54 * S, 0.18 * S, 0.14 * S, 2, 2.4)), matBrass));
    medHost.position.set(medAnchor[0] + 0.10 * S, L.plinthH + 0.56 * S, medAnchor[2] + L.rPillarBase * 0.72);
    medHost.rotation.set(-0.12, 0.24, -0.06);
    animGroup.add(medHost);
    mountSurfaceDecal('reef_medallion_face', medHost, matMedallion, [0.42 * S, 0.42 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.006 * S,
        parent: medHost
    });

    // 9. Bioluminescent Polyp Nodes Along Arch Spine (Localized <= 10% Emissive Area)
    const bioNodeGeo = makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.10, seed: 73 });
    for (const [ni, nu, ndz, ndy] of [
        [1, 0.22, 0.28, 0.10],
        [2, 0.36, 0.24, 0.18],
        [3, 0.50, 0.26, 0.16],
        [4, 0.64, 0.24, 0.14],
        [5, 0.78, 0.28, 0.08],
        [6, 0.44, -0.26, 0.18],
        [7, 0.60, -0.26, 0.14]
    ]) {
        const pt = evalArchPt(nu);
        const rAt = evalArchRadius(nu);
        const nodeMesh = makeMesh(`bio_polyp_node_${ni}`, bioNodeGeo, matBioGlow, false);
        nodeMesh.position.set(pt[0], pt[1] + ndy * S * (rAt / L.rArchCrown), pt[2] + ndz * S * (rAt / L.rArchCrown));
        animGroup.add(nodeMesh);
    }
    bioNodeGeo.dispose();

    // 10. Structural Toggle: Giant Anemones, Faceted Abyssal Crystals, Hanging Spore Pods & Giant Clam
    if (hasAnemoneAndCrystals) {
        // A. Hanging Bioluminescent Spore Lantern Pods Suspended from Arch Soffit
        const podShellGeo = makeLatheProfile([
            [0, 0],
            [0.08 * S, 0.04 * S],
            [0.13 * S, 0.14 * S],
            [0.11 * S, 0.26 * S],
            [0.05 * S, 0.34 * S],
            [0, 0.36 * S]
        ], lodSeg(12, 8));
        const podCoreGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 1.35, seed: 88 });
        for (const [pi, pu, dropLen] of [
            [1, 0.38, 0.32 * S],
            [2, 0.52, 0.44 * S],
            [3, 0.65, 0.28 * S]
        ]) {
            const pCeil = evalArchPt(pu);
            const rCeil = evalArchRadius(pu);
            const attachTop = [pCeil[0], pCeil[1] - rCeil * 0.72, pCeil[2]];
            const podTop = [pCeil[0], attachTop[1] - dropLen, pCeil[2]];
            makeStrutBetween(`spore_tendril_${pi}`, [pCeil[0], pCeil[1] - rCeil * 0.35, pCeil[2]], podTop, [0.024 * S, 0.014 * S], matCoralSecondary, { parent: animGroup, embed: 0.03 * S });

            const podShell = makeMesh(`spore_pod_shell_${pi}`, podShellGeo, matSporeGlass, false);
            podShell.position.set(podTop[0], podTop[1] - 0.34 * S, podTop[2]);
            if (pi === 2) markNamedPart(podShell);
            animGroup.add(podShell);

            const podCore = makeMesh(`spore_pod_core_${pi}`, podCoreGeo, matBioGlow, false);
            podCore.position.set(podTop[0], podTop[1] - 0.19 * S, podTop[2]);
            animGroup.add(podCore);
        }
        podShellGeo.dispose();
        podCoreGeo.dispose();

        // B. Giant Sea Anemone Clusters (Left Front & Right Back)
        const anemBaseGeo = makeLatheProfile([
            [0, 0],
            [0.24 * S, 0],
            [0.28 * S, 0.10 * S],
            [0.22 * S, 0.22 * S],
            [0.16 * S, 0.25 * S],
            [0, 0.22 * S]
        ], lodSeg(12, 8));
        const anemoneSpots = [
            { name: 'anemone_l', x: clampPlinthX(-L.halfSpan * 0.56, 0.44 * S), z: clampPlinthZ(0.76 * S, 0.42 * S) },
            { name: 'anemone_r', x: clampPlinthX(L.halfSpan * 0.58, 0.44 * S), z: clampPlinthZ(-0.74 * S, 0.42 * S) }
        ];
        for (const [ai, an] of anemoneSpots.entries()) {
            const aBase = markNamedPart(makeMesh(`${an.name}_base`, anemBaseGeo, matShell));
            aBase.position.set(an.x, L.plinthH + 0.01 * S, an.z);
            animGroup.add(aBase);

            const tentacleCount = 6;
            for (let t = 0; t < tentacleCount; t++) {
                const ang = (t / tentacleCount) * Math.PI * 2 + ai * 0.5;
                const ca = Math.cos(ang), sa = Math.sin(ang);
                const tPts = [
                    [an.x + ca * 0.10 * S, L.plinthH + 0.16 * S, an.z + sa * 0.10 * S],
                    [an.x + ca * 0.20 * S, L.plinthH + 0.34 * S, an.z + sa * 0.20 * S],
                    [an.x + ca * 0.26 * S, L.plinthH + 0.48 * S, an.z + sa * 0.26 * S]
                ];
                const tGeo = makeTaperedTube(tPts, [0.042 * S, 0.030 * S, 0.018 * S], 8, 6);
                const tMesh = makeMesh(`${an.name}_tentacle_${t + 1}`, tGeo, t % 2 === 0 ? matCoralPrimary : matBioGlow, t % 2 === 0);
                animGroup.add(tMesh);
            }
        }
        anemBaseGeo.dispose();

        // C. Faceted Abyssal Crystal Shards (Right Shoulder + Left Rear Plinth)
        const shardGeoRaw = makeLatheProfile([
            [0, 0],
            [0.11 * S, 0],
            [0.12 * S, 0.18 * S],
            [0.095 * S, 0.52 * S],
            [0, 0.72 * S]
        ], 6);
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(shardGeoRaw));
        const rightShoulder = evalArchPt(0.86);
        const crystalSpecs = [
            { x: rightShoulder[0] + 0.24 * S, y: rightShoulder[1] + 0.10 * S, z: rightShoulder[2] + 0.14 * S, sc: [0.95, 1.05, 0.95], rot: [0.18, 0.4, -0.34] },
            { x: rightShoulder[0] + 0.34 * S, y: rightShoulder[1] - 0.04 * S, z: rightShoulder[2] + 0.04 * S, sc: [0.72, 0.78, 0.72], rot: [0.12, 1.2, -0.52] },
            { x: clampPlinthX(-L.halfSpan * 0.88, 0.42 * S), y: L.plinthH + 0.02 * S, z: clampPlinthZ(-0.78 * S, 0.42 * S), sc: [1.05, 1.15, 1.05], rot: [-0.22, 0.8, 0.24] },
            { x: clampPlinthX(-L.halfSpan * 0.78, 0.42 * S), y: L.plinthH + 0.02 * S, z: clampPlinthZ(-0.66 * S, 0.42 * S), sc: [0.75, 0.82, 0.75], rot: [-0.14, 1.9, 0.38] }
        ];
        for (const [ci, cr] of crystalSpecs.entries()) {
            const cMesh = makeMesh(`abyssal_crystal_${ci + 1}`, shardGeo, matBioGlow, false);
            cMesh.position.set(cr.x, cr.y, cr.z);
            cMesh.scale.set(cr.sc[0], cr.sc[1], cr.sc[2]);
            cMesh.rotation.set(cr.rot[0], cr.rot[1], cr.rot[2]);
            if (ci === 0) markNamedPart(cMesh);
            animGroup.add(cMesh);
        }
        shardGeo.dispose();

        // D. Giant Iridescent Pearl Clam Seated on Right Front Terrace
        const clamX = clampPlinthX(L.halfSpan * 0.56, 0.52 * S);
        const clamZ = clampPlinthZ(0.86 * S, 0.46 * S);
        const clamLowerGeo = makeSmoothBlob(0.32 * S, { wSeg: 12, hSeg: 8, amp: 0.08, scaleX: 1.25, scaleY: 0.42, scaleZ: 1.08, seed: 91 });
        const clamLower = markNamedPart(makeMesh('reef_giant_clam_lower', clamLowerGeo, matShell));
        clamLower.position.set(clamX, L.plinthH + 0.10 * S, clamZ);
        clamLower.rotation.y = -0.45;
        animGroup.add(clamLower);

        const clamUpperGeo = makeSmoothBlob(0.31 * S, { wSeg: 12, hSeg: 8, amp: 0.08, scaleX: 1.22, scaleY: 0.36, scaleZ: 1.05, seed: 92 });
        const clamUpper = makeMesh('reef_giant_clam_upper', clamUpperGeo, matShell);
        clamUpper.position.set(clamX + 0.06 * S, L.plinthH + 0.30 * S, clamZ - 0.14 * S);
        clamUpper.rotation.set(-0.68, -0.45, 0);
        animGroup.add(clamUpper);

        const pearlGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.02, seed: 95 });
        const pearlMesh = makeMesh('reef_giant_clam_pearl', pearlGeo, matBioGlow, false);
        pearlMesh.position.set(clamX, L.plinthH + 0.21 * S, clamZ);
        animGroup.add(pearlMesh);
    }

    // Standard Sockets (Canonical SocketTag Enum)
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.04 * S, L.plinthD * 0.42], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.keystoneShiftX, L.archTopY + L.rArchCrown * 0.65, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('arch_center', animGroup, [0, L.plinthH + L.archH * 0.46, 0], [0, 0, 0], { accepts: ['vfx_status', 'pickup'] });

    // Analytical Colliders (Open Swim-Through Arch Envelope)
    addAutoCollider(plinth, { name: 'col_reef_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_arch_pillar_l',
        type: 'box',
        parentNode: animGroup,
        center: [-L.halfSpan * 0.92, L.plinthH + L.archH * 0.42, 0],
        halfExtents: [L.rPillarBase * 1.15, L.archH * 0.44, L.rPillarBase * 1.15],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_arch_pillar_r',
        type: 'box',
        parentNode: animGroup,
        center: [L.halfSpan * 0.92, L.plinthH + L.archH * 0.42, 0],
        halfExtents: [L.rPillarBase * 1.15, L.archH * 0.44, L.rPillarBase * 1.15],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_arch_crown',
        type: 'box',
        parentNode: animGroup,
        center: [L.keystoneShiftX, L.archTopY - L.rArchCrown * 0.2, 0],
        halfExtents: [L.halfSpan * 0.85, L.rArchCrown * 1.15, L.rArchCrown * 1.25],
        layer: 'terrain'
    });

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