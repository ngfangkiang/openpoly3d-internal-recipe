// Asset: shotgun_shell | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// 12-Gauge Stylized Shotgun Shell — 4-Stage Precision Ordinance (High-Brass Head, Fluted Polymer Hull, Crimp Collar, Configurable Payload Nose)

export const meta = {
    id: 'shotgun_shell',
    name: '12-Gauge Tactical Shotgun Shell',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'ammo', 'shotgun_shell', '12_gauge', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_buck', options: ['crimson_buck', 'tactical_black', 'forest_hunter', 'amber_dragon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        loadType: { type: 'select', group: 'structure', default: 'rifled_slug', options: ['star_crimp', 'rifled_slug', 'breacher_sabot'] },
        shellLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.70, step: 0.02 },
        hasTracerCore: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: '12GA Rifled Slug', values: { colorway: 'crimson_buck', accentColor: '', loadType: 'rifled_slug', shellLength: 0.56, hasTracerCore: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Star-Crimp', values: { colorway: 'forest_hunter', accentColor: '', loadType: 'star_crimp', shellLength: 0.44, hasTracerCore: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Magnum Breacher Sabot', values: { colorway: 'tactical_black', accentColor: '', loadType: 'breacher_sabot', shellLength: 0.70, hasTracerCore: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Dragon Breath Tracer', values: { colorway: 'amber_dragon', accentColor: '#FF9E2C', loadType: 'rifled_slug', shellLength: 0.60, hasTracerCore: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stealth Breacher', values: { colorway: 'tactical_black', accentColor: '#00E5FF', loadType: 'breacher_sabot', shellLength: 0.52, hasTracerCore: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_pump_shotgun', 'military_ammo_crate', 'brass_rifle_cartridge', 'muzzle_blast_burst'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeDiamondBlade, makeBeveledExtrude, makeRecessedPanel,
        makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_buck', 'tactical_black', 'forest_hunter', 'amber_dragon'], 'crimson_buck');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const loadType = pick(options.loadType, ['star_crimp', 'rifled_slug', 'breacher_sabot'], 'rifled_slug');
    const shellLength = clamp(options.shellLength, 0.44, 0.70, 0.56);
    const hasTracerCore = options.hasTracerCore !== undefined ? Boolean(options.hasTracerCore) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, loadType, shellLength, hasTracerCore, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: loadType === 'breacher_sabot' ? 'epic' : 'rare'
    });

    const PALETTES = {
        crimson_buck: { hull: '#C93B4B', brass: '#D4A24C', steel: '#B8C4D0', trim: '#3A414A', primer: '#D98C5F', glow: '#FF9E2C', label: '00 BUCK' },
        tactical_black: { hull: '#323842', brass: '#C79B4B', steel: '#C2CDD8', trim: '#22262E', primer: '#D4A24C', glow: '#00E5FF', label: 'TACTICAL' },
        forest_hunter: { hull: '#3B8C5A', brass: '#D4A24C', steel: '#AEB9C4', trim: '#3D352E', primer: '#C87D55', glow: '#56E39F', label: 'MAGNUM' },
        amber_dragon: { hull: '#D96B27', brass: '#E2B454', steel: '#525964', trim: '#2E2A28', primer: '#E07A48', glow: '#FF6B1A', label: 'INCENDIARY' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_buck;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: shellLength * S,
        halfL: shellLength * 0.5 * S,
        rHull: 0.084 * S,
        rRim: 0.105 * S,
        rBrass: 0.090 * S,
        rCollar: 0.097 * S,
        rPrimer: 0.032 * S,
        rSlug: 0.072 * S,
        rCore: 0.102 * S,
        rimLen: 0.026 * S,
        brassLen: shellLength * 0.29 * S,
        collarLen: 0.056 * S,
        noseLen: shellLength * 0.24 * S
    });

    const matHull = makeMat('mat_shell_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.04, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_shell_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matSteel = makeMat('mat_shell_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matTrim = makeMat('mat_shell_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.04, microKind: 'knurled_grip', aoAxis: 'uniform'
    });
    const matPrimer = makeMat('mat_shell_primer', 'metal_hardware', {
        color: pal.primer, roughness: 0.26, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matCore = makeMat('mat_shell_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14, aoAxis: 'uniform',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_buck;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shell_hull) matByName.mat_shell_hull.color.set(p.hull);
        if (matByName.mat_shell_brass) matByName.mat_shell_brass.color.set(p.brass);
        if (matByName.mat_shell_steel) matByName.mat_shell_steel.color.set(p.steel);
        if (matByName.mat_shell_trim) matByName.mat_shell_trim.color.set(p.trim);
        if (matByName.mat_shell_primer) matByName.mat_shell_primer.color.set(p.primer);
        if (matByName.mat_shell_core) {
            matByName.mat_shell_core.color.set(g);
            setDayEmissive(matByName.mat_shell_core, g, 0.35);
            setNightEmissive(matByName.mat_shell_core, g, 1.55);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    const zRear = -L.halfL;
    const zBrassEnd = zRear + L.brassLen;
    const zHullEnd = L.halfL - L.noseLen;

    // Stage 4: High-Brass Head, Flanged Extractor Rim & Recessed Primer Assembly (-Z)
    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, zRear],
        [L.rRim * 0.90, zRear],
        [L.rRim, zRear + 0.006 * S],
        [L.rRim, zRear + L.rimLen - 0.005 * S],
        [L.rRim * 0.92, zRear + L.rimLen],
        [L.rHull * 0.94, zRear + L.rimLen + 0.008 * S],
        [L.rHull * 0.94, zRear + L.rimLen + 0.018 * S],
        [0, zRear + L.rimLen + 0.018 * S]
    ], 20), 0.14);
    rimGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('shell_brass_rim', rimGeo, matBrass)));
    rimGeo.dispose();

    const brassGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, zRear + L.rimLen + 0.010 * S],
        [L.rBrass * 0.96, zRear + L.rimLen + 0.010 * S],
        [L.rBrass, zRear + L.rimLen + 0.024 * S],
        [L.rBrass, zBrassEnd - 0.012 * S],
        [L.rBrass * 0.96, zBrassEnd],
        [0, zBrassEnd]
    ], 20), 0.12);
    brassGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('shell_brass_head', brassGeo, matBrass)));
    brassGeo.dispose();

    const brassBandGeo = makeLatheProfile([
        [L.rBrass * 0.96, 0],
        [L.rBrass * 1.06, 0.004 * S],
        [L.rBrass * 1.06, 0.014 * S],
        [L.rBrass * 0.96, 0.018 * S]
    ], 18);
    brassBandGeo.rotateX(Math.PI * 0.5);
    for (const [bi, bz] of [[1, zRear + L.rimLen + 0.032 * S], [2, zBrassEnd - 0.026 * S]]) {
        const band = makeMesh(`shell_brass_ring_${bi}`, brassBandGeo, matBrass);
        band.position.set(0, 0, bz);
        spinPivot.add(band);
    }
    brassBandGeo.dispose();

    const primerPocketGeo = makeRecessedPanel(L.rPrimer * 2.55, L.rPrimer * 2.55, 0.024 * S, 0.008 * S, 0.014 * S, 0.003 * S);
    const primerPocket = markNamedPart(makeMesh('shell_primer_pocket', primerPocketGeo, matTrim));
    primerPocket.rotation.y = Math.PI;
    primerPocket.position.set(0, 0, zRear + 0.004 * S);
    spinPivot.add(primerPocket);
    primerPocketGeo.dispose();

    const primerCapGeo = makeLatheProfile([
        [0, -0.006 * S],
        [L.rPrimer * 0.86, -0.006 * S],
        [L.rPrimer, -0.001 * S],
        [L.rPrimer, 0.010 * S],
        [0, 0.010 * S]
    ], 16);
    primerCapGeo.rotateX(Math.PI * 0.5);
    const primerCap = markNamedPart(makeMesh('shell_primer_cap', primerCapGeo, matPrimer));
    primerCap.position.set(0, 0, zRear - 0.002 * S);
    spinPivot.add(primerCap);
    primerCapGeo.dispose();

    const primerRingGeo = new THREE.TorusGeometry(L.rPrimer * 1.04, 0.0045 * S, 8, 18);
    const primerRing = makeMesh('shell_primer_seal', primerRingGeo, matCore, false);
    primerRing.position.set(0, 0, zRear - 0.003 * S);
    spinPivot.add(primerRing);
    primerRingGeo.dispose();

    // Stage 3: Fluted Polymer Hull, Tactical Ribs & Stencil Decals
    const hullGeo = makeLatheProfile([
        [0, zBrassEnd - 0.014 * S],
        [L.rHull * 0.96, zBrassEnd - 0.014 * S],
        [L.rHull, zBrassEnd + 0.008 * S],
        [L.rHull, zHullEnd - 0.006 * S],
        [L.rHull * 0.95, zHullEnd + 0.008 * S],
        [0, zHullEnd + 0.008 * S]
    ], 22);
    hullGeo.rotateX(Math.PI * 0.5);
    const hullMesh = markNamedPart(makeMesh('shell_polymer_hull', hullGeo, matHull));
    spinPivot.add(hullMesh);
    hullGeo.dispose();

    const hullBodyLen = (zHullEnd - zBrassEnd) - 0.036 * S;
    const hullMidZ = (zBrassEnd + zHullEnd) * 0.5;
    const ribGeo = makeRoundedBox(0.011 * S, 0.011 * S, Math.max(0.06 * S, hullBodyLen), 0.0035 * S, 1, 2.4);
    const ribAnglesDeg = [-48, -24, 0, 24, 48, 132, 156, 180, 204, 228];
    for (let i = 0; i < ribAnglesDeg.length; i++) {
        const ang = (ribAnglesDeg[i] * Math.PI) / 180;
        const rib = makeMesh(`shell_hull_rib_${i + 1}`, ribGeo, matHull);
        rib.position.set(Math.cos(ang) * (L.rHull - 0.001 * S), Math.sin(ang) * (L.rHull - 0.001 * S), hullMidZ);
        rib.rotation.z = ang;
        spinPivot.add(rib);
    }
    ribGeo.dispose();

    const loadLabel = loadType === 'rifled_slug' ? '12GA SLUG' : loadType === 'breacher_sabot' ? '12GA SABOT' : `12GA ${pal.label}`;
    const matStencil = makeCanvasDecal('mat_shell_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#F7F1E3';
        ctx2d.fillRect(14, 16, w - 28, 12);
        ctx2d.fillRect(14, h - 28, w - 28, 12);
        ctx2d.fillStyle = '#D4A24C';
        for (let k = 0; k < 4; k++) {
            ctx2d.fillRect(18 + k * 24, 34, 14, 10);
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(loadLabel, w * 0.5, h * 0.58, w - 32);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.12 });

    const decalW = Math.min(0.11 * S, L.rHull * 1.25);
    const decalH = Math.min(0.18 * S, hullBodyLen * 0.82);
    mountSurfaceDecal('shell_stencil_top', hullMesh, matStencil, [decalW, decalH], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });
    mountSurfaceDecal('shell_stencil_bot', hullMesh, matStencil, [decalW, decalH], {
        face: '-y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });

    // Stage 2: Sculpted Forward Crimp Collar, Gas Vents & Optional Tracer Core
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rHull * 0.94, 0],
        [L.rCollar, 0.010 * S],
        [L.rCollar, L.collarLen - 0.010 * S],
        [L.rHull * 0.94, L.collarLen],
        [0, L.collarLen]
    ], 18), 0.14);
    collarGeo.rotateX(Math.PI * 0.5);
    const collar = markNamedPart(makeMesh('shell_crimp_collar', collarGeo, matTrim));
    collar.position.set(0, 0, zHullEnd - L.collarLen * 0.72);
    spinPivot.add(collar);
    collarGeo.dispose();

    const ventGeo = makeRecessedPanel(0.026 * S, 0.036 * S, 0.016 * S, 0.005 * S, 0.008 * S, 0.002 * S);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const vent = makeMesh(`shell_collar_vent_${i + 1}`, ventGeo, matSteel);
        vent.position.set(Math.cos(a) * (L.rCollar - 0.003 * S), Math.sin(a) * (L.rCollar - 0.003 * S), zHullEnd - L.collarLen * 0.22);
        vent.rotation.set(Math.PI * 0.5, 0, a - Math.PI * 0.5);
        spinPivot.add(vent);
    }
    ventGeo.dispose();

    if (hasTracerCore) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, zHullEnd - L.collarLen * 0.22], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rCore, 0.0075 * S, 8, 22);
        corePivot.add(makeMesh('shell_tracer_ring', ringGeo, matCore, false));
        ringGeo.dispose();
        const studGeo = makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const stud = makeMesh(`shell_tracer_node_${i + 1}`, studGeo, matCore, false);
            stud.position.set(Math.cos(a) * (L.rCore + 0.006 * S), Math.sin(a) * (L.rCore + 0.006 * S), 0);
            corePivot.add(stud);
        }
        studGeo.dispose();
    }

    // Stage 1: Configurable Payload Nose (+Z Focal Silhouette)
    const crimpLipGeo = makeLatheProfile([
        [0, 0],
        [L.rHull * 0.96, 0],
        [L.rHull * 0.98, 0.012 * S],
        [L.rHull * 0.84, 0.032 * S],
        [0, 0.032 * S]
    ], 18);
    crimpLipGeo.rotateX(Math.PI * 0.5);
    const crimpLip = markNamedPart(makeMesh('shell_crimp_lip', crimpLipGeo, matHull));
    crimpLip.position.set(0, 0, zHullEnd - 0.006 * S);
    spinPivot.add(crimpLip);
    crimpLipGeo.dispose();

    let zNoseTip = zHullEnd + L.noseLen;

    if (loadType === 'star_crimp') {
        const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.026 * S, 0],
            [0.026 * S, 0],
            [0.012 * S, L.noseLen * 0.62],
            [0, L.noseLen * 0.72],
            [-0.012 * S, L.noseLen * 0.62]
        ], 0.014 * S, 0.0035 * S, { axis: 'z', cornerRadius: 0.003 * S }), 0.14);
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const petal = markNamedPart(makeMesh(`shell_crimp_petal_${i + 1}`, petalGeo, matHull));
            petal.rotation.order = 'ZYX';
            petal.rotation.set(0.68, 0, a - Math.PI * 0.5);
            petal.position.set(Math.cos(a) * L.rHull * 0.68, Math.sin(a) * L.rHull * 0.68, zHullEnd + 0.016 * S);
            spinPivot.add(petal);
        }
        petalGeo.dispose();

        const sealGeo = makeLatheProfile([
            [0, 0],
            [L.rHull * 0.36, 0],
            [L.rHull * 0.28, 0.022 * S],
            [0, 0.026 * S]
        ], 14);
        sealGeo.rotateX(Math.PI * 0.5);
        const seal = markNamedPart(makeMesh('shell_crimp_seal', sealGeo, matBrass));
        seal.position.set(0, 0, zHullEnd + L.noseLen * 0.52);
        spinPivot.add(seal);
        sealGeo.dispose();
        zNoseTip = zHullEnd + L.noseLen * 0.78;
    } else if (loadType === 'rifled_slug') {
        const slugGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rSlug * 0.96, 0],
            [L.rSlug, L.noseLen * 0.36],
            [L.rSlug * 0.86, L.noseLen * 0.68],
            [L.rSlug * 0.54, L.noseLen * 0.92],
            [L.rSlug * 0.36, L.noseLen],
            [0, L.noseLen]
        ], 18), 0.16);
        slugGeo.rotateX(Math.PI * 0.5);
        const slug = markNamedPart(makeMesh('shell_rifled_slug', slugGeo, matSteel));
        slug.position.set(0, 0, zHullEnd + 0.006 * S);
        spinPivot.add(slug);
        slugGeo.dispose();

        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0],
            [L.noseLen * 0.64, 0],
            [L.noseLen * 0.56, 0.015 * S],
            [0.012 * S, 0.016 * S]
        ], 0.009 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.002 * S }), 0.14);
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const fin = makeMesh(`shell_slug_fin_${i + 1}`, finGeo, matSteel);
            fin.rotation.order = 'ZYX';
            fin.rotation.set(0.18, 0, a);
            fin.position.set(Math.cos(a) * L.rSlug * 0.84, Math.sin(a) * L.rSlug * 0.84, zHullEnd + 0.022 * S);
            spinPivot.add(fin);
        }
        finGeo.dispose();

        const hollowGeo = makeRecessedPanel(L.rSlug * 0.62, L.rSlug * 0.62, 0.022 * S, 0.006 * S, 0.014 * S, 0.0025 * S);
        const hollow = markNamedPart(makeMesh('shell_slug_hollow_tip', hollowGeo, matTrim));
        hollow.position.set(0, 0, zHullEnd + L.noseLen - 0.006 * S);
        spinPivot.add(hollow);
        hollowGeo.dispose();
        zNoseTip = zHullEnd + L.noseLen + 0.005 * S;
    } else {
        const sabotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rSlug * 1.04, 0],
            [L.rSlug * 0.94, L.noseLen * 0.36],
            [L.rSlug * 0.62, L.noseLen * 0.55],
            [0, L.noseLen * 0.55]
        ], 16), 0.14);
        sabotGeo.rotateX(Math.PI * 0.5);
        const sabot = markNamedPart(makeMesh('shell_sabot_carrier', sabotGeo, matTrim));
        sabot.position.set(0, 0, zHullEnd + 0.008 * S);
        spinPivot.add(sabot);
        sabotGeo.dispose();

        const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0],
            [L.noseLen * 0.72, 0],
            [L.noseLen * 0.80, 0.024 * S],
            [L.noseLen * 0.48, 0.032 * S],
            [0.012 * S, 0.018 * S]
        ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S }), 0.16);
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const tooth = makeMesh(`shell_breacher_tooth_${i + 1}`, toothGeo, matSteel);
            tooth.rotation.order = 'ZYX';
            tooth.rotation.set(0.06, 0, a);
            tooth.position.set(Math.cos(a) * L.rSlug * 0.72, Math.sin(a) * L.rSlug * 0.72, zHullEnd + 0.018 * S);
            spinPivot.add(tooth);
        }
        toothGeo.dispose();

        const dartLen = L.noseLen * 1.12;
        const dartGeo = bakeConvexEdgeHighlight(makeDiamondBlade(dartLen, L.rSlug * 0.52, L.rSlug * 0.64, L.rSlug * 0.44, 0.44), 0.18);
        dartGeo.rotateX(Math.PI * 0.5);
        const dart = markNamedPart(makeMesh('shell_sabot_penetrator', dartGeo, matSteel));
        dart.position.set(0, 0, zHullEnd + 0.016 * S);
        spinPivot.add(dart);
        dartGeo.dispose();

        const tipBandGeo = new THREE.TorusGeometry(L.rSlug * 0.34, 0.006 * S, 8, 16);
        const tipBand = makeMesh('shell_sabot_core_band', tipBandGeo, matCore, false);
        tipBand.position.set(0, 0, zHullEnd + L.noseLen * 0.56);
        spinPivot.add(tipBand);
        tipBandGeo.dispose();
        zNoseTip = zHullEnd + 0.016 * S + dartLen;
    }

    addSocket('nose_hit', animGroup, [0, 0, zNoseTip], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, zRear - 0.012 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shotgun_shell_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}