// Asset: modular_coral_reef_wall | Pack: water_river | OpenPoly3D V1.0 Recipe
// 2m seamless modular coral reef wall with porous limestone strata, branching staghorn/plate corals, grotto arch variant, and bioluminescent polyps.
export const meta = {
    id: 'modular_coral_reef_wall',
    name: 'Modular Coral Reef Wall',
    pack: 'water_river',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'underwater_barrier'],
    sceneTags: ['coral', 'reef', 'wall', 'modular', 'underwater', 'aquatic', 'ocean'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tropical_reef', options: ['tropical_reef', 'abyssal_bloom', 'sunbleached_atoll'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.6, min: 2.2, max: 3.2, step: 0.2 },
        coralTier: { type: 'select', group: 'structure', default: 'lush_canopy', options: ['lush_canopy', 'arch_grotto', 'bare_limestone'] },
        hasAnemoneClusters: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Tropical Coral Wall',
            values: { colorway: 'tropical_reef', accentColor: '', wallHeight: 2.6, coralTier: 'lush_canopy', hasAnemoneClusters: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Limestone',
            values: { colorway: 'sunbleached_atoll', accentColor: '', wallHeight: 2.2, coralTier: 'bare_limestone', hasAnemoneClusters: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Lush Reef Wall',
            values: { colorway: 'tropical_reef', accentColor: '', wallHeight: 3.2, coralTier: 'lush_canopy', hasAnemoneClusters: true, nightMode: false }
        },
        night_or_state: {
            label: 'Abyssal Night Bloom',
            values: { colorway: 'abyssal_bloom', accentColor: '#00E5FF', wallHeight: 2.8, coralTier: 'lush_canopy', hasAnemoneClusters: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Abyssal Grotto Arch',
            values: { colorway: 'abyssal_bloom', accentColor: '#FF3B6B', wallHeight: 3.0, coralTier: 'arch_grotto', hasAnemoneClusters: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_coral_reef_corner', 'modular_reef_arch_gate', 'bioluminescent_kelp_pillar', 'sunken_amphora_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeImplicitBlob, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tropical_reef', 'abyssal_bloom', 'sunbleached_atoll'], 'tropical_reef');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.2, 3.2, 2.6);
    const coralTier = pick(options.coralTier, ['lush_canopy', 'arch_grotto', 'bare_limestone'], 'lush_canopy');
    const hasAnemoneClusters = options.hasAnemoneClusters !== undefined ? Boolean(options.hasAnemoneClusters) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, coralTier, hasAnemoneClusters, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tropical_reef: {
            limestone: '#8D959C',
            strata: '#5E6A74',
            coralPrimary: '#F06A5A',
            coralSecondary: '#2CB5A0',
            kelp: '#2E7D5B',
            nacre: '#E8DFD1',
            biolum: '#00E5FF'
        },
        abyssal_bloom: {
            limestone: '#4B5768',
            strata: '#333C4B',
            coralPrimary: '#9B5DE5',
            coralSecondary: '#2A7F9E',
            kelp: '#1E5B63',
            nacre: '#B8C6D8',
            biolum: '#00E5FF'
        },
        sunbleached_atoll: {
            limestone: '#C8BDA8',
            strata: '#9C907C',
            coralPrimary: '#E39A64',
            coralSecondary: '#5CA69A',
            kelp: '#4F7A4D',
            nacre: '#F3ECE0',
            biolum: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tropical_reef;
    const biolumHex = resolveHex(accentColor, pal.biolum);

    const isArch = coralTier === 'arch_grotto';
    const isLush = coralTier === 'lush_canopy';
    const dadoH = 0.34;
    const crestH = 0.24;
    const archW = 1.02;
    const archH = Math.min(wallHeight - crestH - 0.36, 1.84);
    const shaftH = wallHeight - dadoH - crestH;
    const recessH = Math.min(0.88, shaftH * 0.50);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.42,
        dadoH,
        crestH,
        shaftH,
        archW,
        archH,
        sidePierW: (2.0 - archW) * 0.5,
        recessW: 0.88,
        recessH,
        recessY: dadoH + 0.12 + recessH * 0.5,
        rMedallion: 0.145
    });

    const matLimestone = makeMat('mat_reef_limestone', 'stone_mineral', {
        color: pal.limestone,
        roughness: Math.max(0.86, roleProfile.roughnessLadder.primary),
        metalness: 0.02,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matStrata = makeMat('mat_reef_strata', 'stone_mineral', {
        color: pal.strata,
        roughness: 0.82,
        metalness: 0.04,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matCoralPrimary = makeMat('mat_coral_primary', 'organic_skin', {
        color: pal.coralPrimary,
        roughness: 0.46,
        metalness: 0.03,
        microKind: 'scales'
    });
    const matCoralSecondary = makeMat('mat_coral_secondary', 'cloth_accent', {
        color: pal.coralSecondary,
        roughness: 0.54,
        metalness: 0.03
    });
    const matKelp = makeMat('mat_kelp_frond', 'organic_skin', {
        color: pal.kelp,
        roughness: 0.44,
        metalness: 0.04
    });
    const matNacre = makeMat('mat_shell_nacre', 'metal_hardware', {
        color: pal.nacre,
        roughness: 0.22,
        metalness: 0.46,
        hdrMetalness: 0.76
    });
    const matBiolum = makeMat('mat_biolum_polyp', 'emissive_core', {
        color: biolumHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: biolumHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: biolumHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: biolumHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matBiolum, { pulseHz: 0.45, pulseAmpRange: [0.82, 1.18] });

    const matFossilDecal = makeCanvasDecal('mat_reef_fossil_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = pal.strata;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.nacre;
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.nacre;
        ctx.lineWidth = w * 0.036;
        ctx.lineCap = 'round';
        ctx.beginPath();
        const turns = 2.6;
        const steps = 72;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const ang = t * Math.PI * 2 * turns;
            const rr = rad * (0.08 + 0.68 * t);
            const px = cx + Math.cos(ang) * rr;
            const py = cy + Math.sin(ang) * rr;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.stroke();

        ctx.lineWidth = w * 0.016;
        for (let k = 0; k < 14; k++) {
            const t = 0.22 + (k / 14) * 0.72;
            const ang = t * Math.PI * 2 * turns;
            const rIn = rad * (0.08 + 0.68 * Math.max(0, t - 0.14));
            const rOut = rad * (0.08 + 0.68 * t);
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
            ctx.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
            ctx.stroke();
        }
    }, {
        width: 512, height: 512, roughness: 0.76, metalness: 0.05, clipCircle: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tropical_reef;
        const bHex = rHex(applied.accentColor, p.biolum);
        if (matByName.mat_reef_limestone) matByName.mat_reef_limestone.color.set(p.limestone);
        if (matByName.mat_reef_strata) matByName.mat_reef_strata.color.set(p.strata);
        if (matByName.mat_coral_primary) matByName.mat_coral_primary.color.set(p.coralPrimary);
        if (matByName.mat_coral_secondary) matByName.mat_coral_secondary.color.set(p.coralSecondary);
        if (matByName.mat_kelp_frond) matByName.mat_kelp_frond.color.set(p.kelp);
        if (matByName.mat_shell_nacre) matByName.mat_shell_nacre.color.set(p.nacre);
        if (matByName.mat_biolum_polyp) {
            matByName.mat_biolum_polyp.color.set(bHex);
            setDayEmissive(matByName.mat_biolum_polyp, bHex, 0.28);
            setNightEmissive(matByName.mat_biolum_polyp, bHex, 1.55);
        }
    });

    // ---- 1. Primary 2.000m Mating Limestone Structure (flatAxes: ['x'] for seamless tiling) ----
    const plinthBase = markNamedPart(makeMesh(
        'reef_plinth_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.14, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStrata
    ));
    plinthBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(plinthBase);

    const crestCap = markNamedPart(makeMesh(
        'reef_crest_cap',
        makeRoundedBox(L.wallW, L.crestH, L.wallD + 0.06, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStrata
    ));
    crestCap.position.set(0, L.wallH - L.crestH * 0.5, 0);
    animGroup.add(crestCap);

    const ledgeFront = makeMesh('reef_ledge_front', makeRoundedBox(1.80, 0.16, 0.12, 0.016, 1, 2.5), matLimestone);
    ledgeFront.position.set(-0.04, L.dadoH + 0.06, L.wallD * 0.5 + 0.04);
    animGroup.add(ledgeFront);

    const ledgeBack = makeMesh('reef_ledge_back', makeRoundedBox(1.76, 0.15, 0.11, 0.016, 1, 2.5), matLimestone);
    ledgeBack.position.set(0.05, L.dadoH + 0.055, -(L.wallD * 0.5 + 0.035));
    animGroup.add(ledgeBack);

    const archColliderNodes = [];
    let fossilHostY = L.dadoH + L.shaftH * 0.80;

    if (isArch) {
        const pierH = L.wallH - L.dadoH - L.crestH;
        const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pier = markNamedPart(makeMesh(`reef_arch_pier_${tag}`, pierGeo, matLimestone));
            pier.position.set(sgn * (L.wallW * 0.5 - L.sidePierW * 0.5), L.dadoH + pierH * 0.5, 0);
            animGroup.add(pier);
            archColliderNodes.push(pier);

            const jamb = makeMesh(`reef_arch_jamb_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.archH - L.dadoH + 0.08, L.wallD + 0.05, 0.014, 1, 2.5)), matStrata);
            jamb.position.set(sgn * (L.archW * 0.5 + 0.055), L.dadoH + (L.archH - L.dadoH) * 0.5, 0);
            animGroup.add(jamb);
        }
        pierGeo.dispose();

        const headerH = L.wallH - L.crestH - L.archH;
        const archHeader = markNamedPart(makeMesh(
            'reef_arch_header',
            makeRoundedBox(L.archW, headerH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
            matLimestone
        ));
        archHeader.position.set(0, L.archH + headerH * 0.5, 0);
        animGroup.add(archHeader);
        archColliderNodes.push(archHeader);

        const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.16, 0.14], [0.16, 0.14], [0.11, -0.13], [-0.11, -0.13]],
            L.wallD + 0.08, 0.014, { axis: 'z', cornerRadius: 0.016 }
        ));
        const keystone = markNamedPart(makeMesh('reef_arch_keystone', keystoneGeo, matStrata));
        keystone.position.set(0, L.archH + 0.04, 0);
        animGroup.add(keystone);
        keystoneGeo.dispose();

        fossilHostY = L.archH + headerH * 0.54;
    } else {
        const wallCore = markNamedPart(makeMesh(
            'reef_wall_core',
            makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
            matLimestone
        ));
        wallCore.position.set(0, L.dadoH + L.shaftH * 0.5, 0);
        animGroup.add(wallCore);

        const frontRecess = markNamedPart(makeMesh(
            'reef_grotto_recess_front',
            makeRecessedPanel(L.recessW, L.recessH, 0.14, 0.09, 0.10, 0.012, { upAxis: '+z' }),
            matStrata
        ));
        frontRecess.position.set(0, L.recessY, L.wallD * 0.5 + 0.05);
        animGroup.add(frontRecess);

        const backRecess = markNamedPart(makeMesh(
            'reef_grotto_recess_back',
            makeRecessedPanel(0.82, L.recessH * 0.88, 0.12, 0.08, 0.08, 0.010, { upAxis: '-z' }),
            matStrata
        ));
        backRecess.position.set(0.06, L.recessY + 0.04, -(L.wallD * 0.5 + 0.04));
        animGroup.add(backRecess);

        fossilHostY = Math.min(L.wallH - L.crestH - L.rMedallion - 0.05, L.recessY + L.recessH * 0.5 + L.rMedallion + 0.07);
    }

    // Circular ammonite fossil stone medallion + 512px decal
    const bossGeo = makeLatheProfile([
        [0, -0.022], [L.rMedallion, -0.022], [L.rMedallion + 0.01, -0.008],
        [L.rMedallion, 0.018], [L.rMedallion * 0.94, 0.024], [0, 0.024]
    ], lodSeg(18, 12));
    const fossilBoss = markNamedPart(makeMesh('reef_fossil_boss', bossGeo, matStrata));
    fossilBoss.rotation.x = Math.PI * 0.5;
    fossilBoss.position.set(0, fossilHostY, L.wallD * 0.5 + 0.022);
    animGroup.add(fossilBoss);
    bossGeo.dispose();

    const decalD = L.rMedallion * 1.66;
    mountSurfaceDecal('reef_fossil_decal', fossilBoss, matFossilDecal, [decalD, decalD], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // ---- 2. Porous Limestone Boulders (makeImplicitBlob) & Stratified Rock Reliefs ----
    const boulderGeoFL = makeImplicitBlob([
        { op: 'add', pos: [0, 0, 0], r: 0.24 },
        { op: 'add', pos: [0.16, -0.06, 0.05], r: 0.17 },
        { op: 'add', pos: [-0.14, 0.12, -0.02], r: 0.16 },
        { op: 'sub', pos: [0.04, 0.06, 0.18], r: 0.09 },
        { op: 'sub', pos: [-0.08, -0.08, 0.17], r: 0.07 }
    ], { resolution: 16, blend: 0.14, noiseAmp: 0.026, noiseFreq: 3.2, seed: 101 });
    const boulderFL = markNamedPart(makeMesh('reef_boulder_fl', boulderGeoFL, matLimestone));
    boulderFL.position.set(-0.62, L.dadoH + 0.12, L.wallD * 0.5 + 0.08);
    boulderFL.rotation.y = 0.18;
    animGroup.add(boulderFL);

    const boulderBR = markNamedPart(makeMesh('reef_boulder_br', boulderGeoFL, matStrata));
    boulderBR.position.set(0.58, L.dadoH + 0.10, -(L.wallD * 0.5 + 0.06));
    boulderBR.rotation.y = Math.PI + 0.25;
    boulderBR.scale.set(0.92, 0.88, 0.90);
    animGroup.add(boulderBR);
    boulderGeoFL.dispose();

    const strataLayout = [
        [-0.72, L.dadoH + L.shaftH * 0.42, L.wallD * 0.5 + 0.012, 0.28, 0.12],
        [0.70, L.dadoH + L.shaftH * 0.68, L.wallD * 0.5 + 0.012, 0.30, 0.13],
        [-0.68, L.dadoH + L.shaftH * 0.78, -(L.wallD * 0.5 + 0.012), 0.32, 0.12],
        [0.72, L.dadoH + L.shaftH * 0.36, -(L.wallD * 0.5 + 0.012), 0.26, 0.11],
        [-0.36, L.wallH - L.crestH - 0.14, -(L.wallD * 0.5 + 0.012), 0.34, 0.10],
        [0.42, L.dadoH + 0.16, L.wallD * 0.5 + 0.04, 0.26, 0.11]
    ];
    for (let i = 0; i < strataLayout.length; i++) {
        const [sx, sy, sz, sw, sh] = strataLayout[i];
        const st = makeMesh(`reef_strata_${i + 1}`, makeRoundedBox(sw, sh, 0.044, 0.012, 1, 2.5), i % 2 === 0 ? matStrata : matLimestone);
        st.position.set(sx, sy, sz);
        st.rotation.z = (rand() - 0.5) * 0.07;
        animGroup.add(st);
    }

    // ---- 3. Terraced Tabletop Plate Corals & Barnacle Clusters (Always Present) ----
    const plateGeo = makeLatheProfile([
        [0, -0.02], [0.055, -0.02], [0.068, 0.03], [0.16, 0.055],
        [0.22, 0.075], [0.23, 0.095], [0.18, 0.105], [0.08, 0.092], [0, 0.088]
    ], lodSeg(16, 10));
    const plateSpecs = [
        { name: 'reef_plate_coral_1', pos: [0.64, L.dadoH + L.shaftH * 0.44, L.wallD * 0.5 + 0.04], rot: [0.18, -0.25, -0.08], scl: [1.05, 0.85, 0.92], mat: matCoralSecondary },
        { name: 'reef_plate_coral_2', pos: [-0.56, L.wallH - 0.05, 0.06], rot: [0.06, 0.35, 0.05], scl: [1.18, 0.92, 1.05], mat: matCoralPrimary },
        { name: 'reef_plate_coral_3', pos: [-0.62, L.dadoH + L.shaftH * 0.54, -(L.wallD * 0.5 + 0.04)], rot: [-0.16, 0.40, 0.06], scl: [0.96, 0.84, 0.88], mat: matCoralSecondary }
    ];
    for (const ps of plateSpecs) {
        const pm = markNamedPart(makeMesh(ps.name, plateGeo, ps.mat));
        pm.position.set(ps.pos[0], ps.pos[1], ps.pos[2]);
        pm.rotation.set(ps.rot[0], ps.rot[1], ps.rot[2]);
        pm.scale.set(ps.scl[0], ps.scl[1], ps.scl[2]);
        animGroup.add(pm);
    }
    plateGeo.dispose();

    const barnacleGeo = makeLatheProfile([
        [0, 0], [0.052, 0], [0.046, 0.04], [0.034, 0.085], [0.024, 0.092], [0.016, 0.068], [0, 0.062]
    ], lodSeg(10, 8));
    const barnacleSpots = [
        [-0.78, L.dadoH - 0.01, L.wallD * 0.5 + 0.05, 1.0],
        [0.74, L.dadoH - 0.01, L.wallD * 0.5 + 0.04, 0.86],
        [-0.44, L.dadoH - 0.01, -(L.wallD * 0.5 + 0.04), 0.92],
        [0.32, L.wallH - 0.02, -0.08, 1.08]
    ];
    for (let i = 0; i < barnacleSpots.length; i++) {
        const [bx, by, bz, bs] = barnacleSpots[i];
        const bm = makeMesh(`reef_barnacle_${i + 1}`, barnacleGeo, matNacre);
        bm.position.set(bx, by, bz);
        bm.scale.set(bs, bs, bs);
        bm.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        animGroup.add(bm);
    }
    barnacleGeo.dispose();

    // ---- 4. Structure Knob: Coral Canopy (Staghorn Antlers, Brain Corals & Sea Fans) ----
    if (isLush || isArch) {
        const addStaghornCluster = (prefix, origin, mat, yawRad, scl) => {
            const branches = [
                [[0, -0.04, 0], [0.02, 0.12, 0.03], [0.06, 0.28, 0.06], [0.09, 0.42, 0.08]],
                [[0.02, 0.10, 0.02], [-0.08, 0.22, 0.06], [-0.14, 0.34, 0.09]],
                [[0.04, 0.18, 0.04], [0.13, 0.28, -0.02], [0.17, 0.37, -0.05]],
                [[-0.01, 0.04, 0], [-0.04, 0.16, -0.09], [-0.06, 0.27, -0.14]]
            ];
            const radii = [
                [0.042 * scl, 0.034 * scl, 0.026 * scl, 0.019 * scl],
                [0.030 * scl, 0.024 * scl, 0.017 * scl],
                [0.026 * scl, 0.020 * scl, 0.015 * scl],
                [0.028 * scl, 0.021 * scl, 0.015 * scl]
            ];
            for (let b = 0; b < branches.length; b++) {
                const pts = branches[b].map(([px, py, pz]) => {
                    const rx = px * Math.cos(yawRad) - pz * Math.sin(yawRad);
                    const rz = px * Math.sin(yawRad) + pz * Math.cos(yawRad);
                    return [origin[0] + rx * scl, origin[1] + py * scl, origin[2] + rz * scl];
                });
                const tubeGeo = makeTaperedTube(pts, radii[b], lodSeg(8, 6), lodSeg(7, 6), { capEnds: true });
                const br = makeMesh(`${prefix}_br_${b + 1}`, tubeGeo, mat);
                animGroup.add(br);
                tubeGeo.dispose();
            }
        };

        addStaghornCluster('staghorn_crest_r', [0.54, L.wallH - 0.04, 0.04], matCoralPrimary, 0.32, 1.05);
        addStaghornCluster('staghorn_crest_l', [-0.22, L.wallH - 0.04, -0.04], matCoralSecondary, -0.58, 0.88);
        if (isLush) {
            addStaghornCluster('staghorn_ledge_l', [-0.66, L.dadoH + 0.28, L.wallD * 0.5 + 0.05], matCoralPrimary, 0.15, 0.82);
        }

        const brainGeo = makeSmoothBlob(0.18, { wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.022, freq: 5.5, scaleX: 1.18, scaleY: 0.78, scaleZ: 1.05, seed: 204 });
        const brainTop = markNamedPart(makeMesh('coral_brain_crest', brainGeo, matCoralPrimary));
        brainTop.position.set(0.14, L.wallH + 0.02, 0.05);
        animGroup.add(brainTop);

        const brainBack = makeMesh('coral_brain_back', brainGeo, matCoralSecondary);
        brainBack.position.set(-0.28, L.dadoH + 0.08, -(L.wallD * 0.5 + 0.08));
        brainBack.scale.set(0.84, 0.84, 0.84);
        animGroup.add(brainBack);
        brainGeo.dispose();

        const fanPts = [
            [-0.03, 0.0], [0.03, 0.0], [0.07, 0.10], [0.18, 0.22], [0.16, 0.34],
            [0.06, 0.40], [-0.06, 0.40], [-0.16, 0.33], [-0.18, 0.20], [-0.07, 0.10]
        ];
        const fanGeo = makeBeveledExtrude(fanPts, 0.032, 0.010, { axis: 'z', cornerRadius: 0.022, bevelSegments: 2 });
        const fanFront = markNamedPart(makeMesh('coral_sea_fan_front', fanGeo, matCoralSecondary));
        fanFront.position.set(0.68, L.dadoH + L.shaftH * 0.66, L.wallD * 0.5 + 0.03);
        fanFront.rotation.set(0.24, -0.35, -0.18);
        animGroup.add(fanFront);

        const fanBack = makeMesh('coral_sea_fan_back', fanGeo, matCoralPrimary);
        fanBack.position.set(0.62, L.wallH - 0.06, -0.09);
        fanBack.rotation.set(-0.18, 0.45, 0.12);
        fanBack.scale.set(0.92, 0.92, 0.92);
        animGroup.add(fanBack);
        fanGeo.dispose();
    }

    // ---- 5. Structure Knob: Bioluminescent Anemones, Giant Clam Pearl & Kelp ----
    if (hasAnemoneClusters) {
        const anemoneStalkGeo = makeLatheProfile([
            [0, -0.02], [0.075, -0.02], [0.068, 0.03], [0.082, 0.085], [0.056, 0.092], [0, 0.075]
        ], lodSeg(12, 8));
        const polypTipGeo = makeSmoothBlob(0.024, { wSeg: 8, hSeg: 6, amp: 0.002, scaleY: 1.55, seed: 309 });

        const anemoneSpots = [
            { name: 'anemone_cluster_1', pos: [-0.56, L.dadoH + 0.14, L.wallD * 0.5 + 0.14] },
            { name: 'anemone_cluster_2', pos: [0.46, L.wallH - 0.01, 0.09] },
            { name: 'anemone_cluster_3', pos: [0.54, L.dadoH + 0.12, -(L.wallD * 0.5 + 0.10)] }
        ];
        for (let a = 0; a < anemoneSpots.length; a++) {
            const spot = anemoneSpots[a];
            const stalk = markNamedPart(makeMesh(spot.name, anemoneStalkGeo, matCoralSecondary));
            stalk.position.set(spot.pos[0], spot.pos[1], spot.pos[2]);
            animGroup.add(stalk);

            for (let t = 0; t < 5; t++) {
                const ang = (t / 5) * Math.PI * 2 + a * 0.4;
                const tip = makeMesh(`${spot.name}_tip_${t + 1}`, polypTipGeo, matBiolum, false);
                tip.position.set(
                    spot.pos[0] + Math.cos(ang) * 0.052,
                    spot.pos[1] + 0.095,
                    spot.pos[2] + Math.sin(ang) * 0.052
                );
                tip.rotation.set(Math.sin(ang) * 0.38, 0, -Math.cos(ang) * 0.38);
                animGroup.add(tip);
            }
        }
        anemoneStalkGeo.dispose();
        polypTipGeo.dispose();

        // Giant clam & glowing pearl inside front grotto alcove (or front-right plinth in arch mode)
        const clamPos = isArch
            ? [0.66, L.dadoH + 0.02, L.wallD * 0.5 + 0.07]
            : [0, L.recessY - L.recessH * 0.5 + 0.10, L.wallD * 0.5 + 0.06];
        const clamShellGeo = makeBeveledExtrude([
            [-0.14, 0.0], [-0.17, 0.08], [-0.10, 0.15], [0.0, 0.17],
            [0.10, 0.15], [0.17, 0.08], [0.14, 0.0]
        ], 0.042, 0.012, { axis: 'z', cornerRadius: 0.02, bevelSegments: 2 });
        const clamBot = markNamedPart(makeMesh('grotto_clam_lower', clamShellGeo, matNacre));
        clamBot.position.set(clamPos[0], clamPos[1], clamPos[2]);
        clamBot.rotation.x = Math.PI * 0.42;
        animGroup.add(clamBot);

        const clamTop = makeMesh('grotto_clam_upper', clamShellGeo, matNacre);
        clamTop.position.set(clamPos[0], clamPos[1] + 0.03, clamPos[2] - 0.02);
        clamTop.rotation.x = -0.32;
        animGroup.add(clamTop);
        clamShellGeo.dispose();

        const pearlGeo = makeSmoothBlob(0.052, { wSeg: 12, hSeg: 10, amp: 0.001, seed: 412 });
        const pearl = markNamedPart(makeMesh('grotto_pearl_core', pearlGeo, matBiolum, false));
        pearl.position.set(clamPos[0], clamPos[1] + 0.075, clamPos[2] + 0.045);
        animGroup.add(pearl);
        pearlGeo.dispose();

        // Asymmetric swaying kelp fronds anchored into plinth (inboard of |x| <= 0.84m)
        const kelpSpecs = [
            {
                name: 'reef_kelp_front_l',
                pts: [[-0.80, L.dadoH - 0.04, L.wallD * 0.5 + 0.04], [-0.82, L.dadoH + 0.34, L.wallD * 0.5 + 0.10], [-0.76, L.dadoH + 0.72, L.wallD * 0.5 + 0.06], [-0.80, L.dadoH + 1.08, L.wallD * 0.5 + 0.12]]
            },
            {
                name: 'reef_kelp_back_r',
                pts: [[0.78, L.dadoH - 0.04, -(L.wallD * 0.5 + 0.04)], [0.80, L.dadoH + 0.38, -(L.wallD * 0.5 + 0.09)], [0.74, L.dadoH + 0.78, -(L.wallD * 0.5 + 0.05)], [0.77, L.dadoH + 1.16, -(L.wallD * 0.5 + 0.10)]]
            }
        ];
        for (const ks of kelpSpecs) {
            const kelpGeo = makeTaperedTube(ks.pts, [0.036, 0.044, 0.032, 0.012], lodSeg(10, 6), 6, {
                profile: 'ribbon', aspect: 0.28, normalHint: [0, 0, 1], capEnds: true
            });
            const km = markNamedPart(makeMesh(ks.name, kelpGeo, matKelp));
            animGroup.add(km);
            kelpGeo.dispose();
        }
    }

    // ---- 6. Sockets & Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.recessY - L.recessH * 0.5 + 0.12, L.wallD * 0.5 + 0.09], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    if (isArch && archColliderNodes.length > 0) {
        addAutoCollider(archColliderNodes[0], { name: 'col_reef_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
        addAutoCollider(archColliderNodes[1], { name: 'col_reef_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
        addAutoCollider(archColliderNodes[2], { name: 'col_reef_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    } else {
        addAutoCollider(animGroup, { name: 'col_reef_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}