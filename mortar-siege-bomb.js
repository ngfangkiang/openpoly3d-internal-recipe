// Asset: mortar_siege_bomb | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 4-stage heavy siege mortar shell (modular fuse/drill/runic nose -> cast-iron ogive & ember vents -> propellant charge boom -> canted shrouded fins & recessed primer).
export const meta = {
    id: 'mortar_siege_bomb',
    name: 'Mortar Siege Bomb',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'mortar', 'siege', 'bomb', 'ordnance', 'dwarf', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironclad', options: ['ironclad', 'imperial_brass', 'obsidian_ember'] },
        bodyLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.96, step: 0.04 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        warheadStyle: { type: 'select', group: 'structure', default: 'percussion_fuse', options: ['percussion_fuse', 'siege_drill', 'runic_core'] },
        finCount: { type: 'number', group: 'structure', default: 4, min: 4, max: 6, step: 2 },
        hasChargeRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Ironclad Siege Shell', values: { colorway: 'ironclad', bodyLength: 0.78, scale: 1.0, warheadStyle: 'percussion_fuse', finCount: 4, hasChargeRings: true, nightMode: false } },
        compact_min: { label: 'Light Trench Round', values: { colorway: 'ironclad', bodyLength: 0.64, scale: 0.85, warheadStyle: 'percussion_fuse', finCount: 4, hasChargeRings: false, nightMode: false } },
        grand_max: { label: 'Grand Bunker Buster', values: { colorway: 'imperial_brass', bodyLength: 0.94, scale: 1.15, warheadStyle: 'siege_drill', finCount: 6, hasChargeRings: true, nightMode: false } },
        night_or_state: { label: 'Ember Runic Mortar', values: { colorway: 'obsidian_ember', bodyLength: 0.82, scale: 1.0, warheadStyle: 'runic_core', finCount: 4, hasChargeRings: true, nightMode: true } },
        alt_silhouette: { label: 'Hex-Fin Breacher', values: { colorway: 'imperial_brass', bodyLength: 0.74, scale: 1.0, warheadStyle: 'siege_drill', finCount: 6, hasChargeRings: false, nightMode: false } }
    },
    relatedAssets: ['heavy_siege_mortar_cannon', 'brass_siege_quarrel', 'alchemical_napalm_flask', 'dwarven_powder_keg'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeDiamondBlade, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironclad', 'imperial_brass', 'obsidian_ember'], 'ironclad');
    const bodyLength = clamp(options.bodyLength, 0.62, 0.96, 0.78);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const warheadStyle = pick(options.warheadStyle, ['percussion_fuse', 'siege_drill', 'runic_core'], 'percussion_fuse');
    const finCount = clampInt(options.finCount, 4, 6, 4) >= 5 ? 6 : 4;
    const hasChargeRings = options.hasChargeRings !== undefined ? Boolean(options.hasChargeRings) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, bodyLength, scale: S, warheadStyle, finCount, hasChargeRings, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        rarity: colorway === 'obsidian_ember' ? 'legendary' : 'epic',
        hostRoleTrack: 'dwarf_veteran'
    });

    const PALETTES = {
        ironclad: { iron: '#434B56', steel: '#B4C0CC', brass: '#D4A24C', charge: '#E5D3B3', leather: '#5A3A22', glow: '#FF8A2B' },
        imperial_brass: { iron: '#563D34', steel: '#C8D2DC', brass: '#E2B44F', charge: '#F2E4C9', leather: '#4B2E1E', glow: '#FFAE34' },
        obsidian_ember: { iron: '#2C3038', steel: '#8B95A3', brass: '#C78A3B', charge: '#C9B8A3', leather: '#3A2622', glow: '#FF5522' }
    };
    const pal = PALETTES[colorway] || PALETTES.ironclad;

    const totalLen = bodyLength * S;
    const halfL = totalLen * 0.5;
    const boomStartZ = -halfL + 0.024 * S;
    const boomEndZ = -halfL + totalLen * 0.37;
    const hullRearZ = boomEndZ - 0.016 * S;
    const hullFrontZ = halfL - 0.145 * S;
    const hullMidZ = (hullRearZ + hullFrontZ) * 0.5 + 0.018 * S;
    const collarFrontZ = hullFrontZ + 0.042 * S;
    const rBoom = 0.042 * S;
    const finSpan = 0.082 * S;
    const rFinTip = rBoom * 0.85 + finSpan;

    const L = strictLayout({
        S,
        totalLen,
        halfL,
        tailTipZ: -halfL,
        noseTipZ: halfL,
        boomStartZ,
        boomEndZ,
        hullRearZ,
        hullFrontZ,
        hullMidZ,
        collarFrontZ,
        coreZ: hullFrontZ - 0.036 * S,
        rBody: 0.128 * S,
        rBoom,
        rCollar: 0.064 * S,
        rFinTip,
        rShroudIn: rFinTip - 0.010 * S,
        rShroudOut: rFinTip + 0.008 * S,
        finLen: 0.148 * S,
        finSpan,
        warheadLen: halfL - collarFrontZ + 0.008 * S
    });

    const matIron = makeMat('mat_bomb_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82,
        microKind: 'metal', weathering: 'subtle', aoAxis: 'radial_y'
    });
    const matSteel = makeMat('mat_bomb_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_bomb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matCharge = makeMat('mat_bomb_charge', 'cloth_accent', {
        color: pal.charge, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold', aoAxis: 'uniform'
    });
    const matLeather = makeMat('mat_bomb_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04,
        microKind: 'leather', aoAxis: 'uniform'
    });
    const matGlass = makeMat('mat_bomb_glass', 'glass_clear', {
        color: '#9BE2FF', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matEmber = makeMat('mat_bomb_ember', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.65 : 0.36,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.36,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironclad;
        if (matByName.mat_bomb_iron) matByName.mat_bomb_iron.color.set(p.iron);
        if (matByName.mat_bomb_steel) matByName.mat_bomb_steel.color.set(p.steel);
        if (matByName.mat_bomb_brass) matByName.mat_bomb_brass.color.set(p.brass);
        if (matByName.mat_bomb_charge) matByName.mat_bomb_charge.color.set(p.charge);
        if (matByName.mat_bomb_leather) matByName.mat_bomb_leather.color.set(p.leather);
        if (matByName.mat_bomb_ember) {
            matByName.mat_bomb_ember.color.set(p.glow);
            setDayEmissive(matByName.mat_bomb_ember, p.glow, 0.36);
            setNightEmissive(matByName.mat_bomb_ember, p.glow, 1.65);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    const hullSpan = L.hullFrontZ - L.hullRearZ;
    const hullGeo = makeLatheProfile([
        [0, L.hullRearZ],
        [L.rBoom * 1.18, L.hullRearZ],
        [L.rBody * 0.62, L.hullRearZ + hullSpan * 0.12],
        [L.rBody * 0.90, L.hullRearZ + hullSpan * 0.28],
        [L.rBody * 0.99, L.hullRearZ + hullSpan * 0.48],
        [L.rBody, L.hullRearZ + hullSpan * 0.64],
        [L.rBody * 0.92, L.hullRearZ + hullSpan * 0.80],
        [L.rCollar * 1.12, L.hullFrontZ - 0.014 * S],
        [L.rCollar * 0.92, L.hullFrontZ],
        [0, L.hullFrontZ]
    ], 22);
    hullGeo.rotateX(Math.PI * 0.5);
    const mainHull = markNamedPart(makeMesh('bomb_main_hull', hullGeo, matIron));
    spinPivot.add(mainHull);
    hullGeo.dispose();

    const boomGeo = makeLatheProfile([
        [0, L.boomStartZ],
        [L.rBoom * 0.94, L.boomStartZ],
        [L.rBoom, L.boomStartZ + 0.03 * S],
        [L.rBoom * 0.92, (L.boomStartZ + L.boomEndZ) * 0.5],
        [L.rBoom * 1.16, L.boomEndZ - 0.015 * S],
        [L.rBoom * 1.24, L.boomEndZ],
        [0, L.boomEndZ]
    ], 16);
    boomGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('bomb_tail_boom', boomGeo, matIron)));
    boomGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.hullFrontZ - 0.012 * S],
        [L.rCollar * 1.16, L.hullFrontZ - 0.012 * S],
        [L.rCollar * 1.20, L.hullFrontZ + 0.012 * S],
        [L.rCollar * 0.96, L.collarFrontZ - 0.008 * S],
        [L.rCollar * 0.86, L.collarFrontZ],
        [0, L.collarFrontZ]
    ], 18));
    collarGeo.rotateX(Math.PI * 0.5);
    const noseCollar = markNamedPart(makeMesh('bomb_nose_collar', collarGeo, matBrass));
    spinPivot.add(noseCollar);
    collarGeo.dispose();

    const spannerGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.022 * S, 0.003 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const lug = makeMesh(`bomb_spanner_lug_${i + 1}`, spannerGeo, matSteel);
        lug.position.set(Math.cos(a) * L.rCollar * 1.12, Math.sin(a) * L.rCollar * 1.12, L.hullFrontZ + 0.010 * S);
        lug.rotation.z = a;
        spinPivot.add(lug);
    }
    spannerGeo.dispose();

    const warheadBaseZ = L.collarFrontZ - 0.008 * S;
    if (warheadStyle === 'percussion_fuse') {
        const fuseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, warheadBaseZ],
            [L.rCollar * 0.80, warheadBaseZ],
            [L.rCollar * 0.74, warheadBaseZ + L.warheadLen * 0.36],
            [L.rCollar * 0.56, warheadBaseZ + L.warheadLen * 0.42],
            [L.rCollar * 0.52, warheadBaseZ + L.warheadLen * 0.72],
            [L.rCollar * 0.28, warheadBaseZ + L.warheadLen * 0.84],
            [0, warheadBaseZ + L.warheadLen * 0.86]
        ], 16));
        fuseGeo.rotateX(Math.PI * 0.5);
        spinPivot.add(markNamedPart(makeMesh('bomb_fuse_body', fuseGeo, matBrass)));
        fuseGeo.dispose();

        const strikerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, warheadBaseZ + L.warheadLen * 0.74],
            [L.rCollar * 0.34, warheadBaseZ + L.warheadLen * 0.78],
            [L.rCollar * 0.38, warheadBaseZ + L.warheadLen * 0.92],
            [L.rCollar * 0.18, L.noseTipZ],
            [0, L.noseTipZ]
        ], 12));
        strikerGeo.rotateX(Math.PI * 0.5);
        spinPivot.add(markNamedPart(makeMesh('bomb_fuse_striker', strikerGeo, matSteel)));
        strikerGeo.dispose();

        const armVaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.026 * S, 0.004 * S], [0.036 * S, 0.036 * S], [0.010 * S, 0.044 * S], [-0.004 * S, 0.016 * S]
        ], 0.007 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.003 * S }));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const av = makeMesh(`bomb_arming_vane_${i + 1}`, armVaneGeo, matSteel);
            av.rotation.order = 'ZYX';
            av.rotation.set(0, 0.32, a - Math.PI * 0.5);
            av.position.set(Math.cos(a) * L.rCollar * 0.52, Math.sin(a) * L.rCollar * 0.52, warheadBaseZ + L.warheadLen * 0.32);
            spinPivot.add(av);
        }
        armVaneGeo.dispose();
    } else if (warheadStyle === 'siege_drill') {
        const drillBladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.warheadLen, L.rCollar * 1.48, L.rCollar * 1.62, 0.026 * S, 0.34), 0.16);
        drillBladeGeo.rotateX(Math.PI * 0.5);
        for (let i = 0; i < 2; i++) {
            const db = markNamedPart(makeMesh(`bomb_drill_flute_${i + 1}`, drillBladeGeo, matSteel));
            db.position.set(0, 0, warheadBaseZ);
            db.rotation.z = i * Math.PI * 0.5;
            spinPivot.add(db);
        }
        drillBladeGeo.dispose();

        const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.032 * S, 0], [0.022 * S, 0.034 * S], [0, 0.022 * S]
        ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S }));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const tooth = makeMesh(`bomb_breach_tooth_${i + 1}`, toothGeo, matBrass);
            tooth.rotation.order = 'ZYX';
            tooth.rotation.set(0, 0.14, a - Math.PI * 0.5);
            tooth.position.set(Math.cos(a) * L.rCollar * 0.58, Math.sin(a) * L.rCollar * 0.58, warheadBaseZ + 0.012 * S);
            spinPivot.add(tooth);
        }
        toothGeo.dispose();
    } else {
        const domeGeo = makeLatheProfile([
            [0, warheadBaseZ],
            [L.rCollar * 0.76, warheadBaseZ],
            [L.rCollar * 0.72, warheadBaseZ + L.warheadLen * 0.45],
            [L.rCollar * 0.48, warheadBaseZ + L.warheadLen * 0.80],
            [0, L.noseTipZ]
        ], 18);
        domeGeo.rotateX(Math.PI * 0.5);
        spinPivot.add(markNamedPart(makeMesh('bomb_runic_dome', domeGeo, matGlass, false)));
        domeGeo.dispose();

        const crystalGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCollar * 0.46, 0));
        crystalGeo.scale(1.0, 1.0, 1.48);
        const crystal = markNamedPart(makeMesh('bomb_runic_crystal', crystalGeo, matEmber, false));
        crystal.position.set(0, 0, warheadBaseZ + L.warheadLen * 0.42);
        spinPivot.add(crystal);
        crystalGeo.dispose();

        const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [L.warheadLen * 0.76, 0.006 * S], [L.warheadLen * 0.86, 0.022 * S],
            [L.warheadLen * 0.42, 0.026 * S], [0, 0.018 * S]
        ], 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S }));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const prong = makeMesh(`bomb_cage_prong_${i + 1}`, prongGeo, matBrass);
            prong.rotation.order = 'ZYX';
            prong.rotation.set(0, 0, a - Math.PI * 0.5);
            prong.position.set(Math.cos(a) * L.rCollar * 0.68, Math.sin(a) * L.rCollar * 0.68, warheadBaseZ);
            spinPivot.add(prong);
        }
        prongGeo.dispose();
    }

    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBody * 0.90, 0],
        [L.rBody * 1.06, 0.004 * S],
        [L.rBody * 1.06, 0.013 * S],
        [L.rBody * 1.01, 0.017 * S],
        [L.rBody * 1.06, 0.021 * S],
        [L.rBody * 1.06, 0.030 * S],
        [L.rBody * 0.90, 0.034 * S]
    ], 22));
    bandGeo.rotateX(Math.PI * 0.5);
    for (const [bi, bz] of [[1, L.hullMidZ + 0.056 * S], [2, L.hullMidZ - 0.082 * S]]) {
        const band = markNamedPart(makeMesh(`bomb_driving_band_${bi}`, bandGeo, matBrass));
        band.position.set(0, 0, bz);
        spinPivot.add(band);
    }
    bandGeo.dispose();

    const ventGeo = makeRecessedPanel(0.036 * S, 0.052 * S, 0.022 * S, 0.006 * S, 0.010 * S, 0.003 * S);
    const ventGlowGeo = makeRoundedBox(0.020 * S, 0.034 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    const ventZ = L.hullFrontZ - 0.058 * S;
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rVent = L.rBody * 0.88;
        const vent = makeMesh(`bomb_shoulder_vent_${i + 1}`, ventGeo, matSteel);
        vent.position.set(Math.cos(a) * rVent, Math.sin(a) * rVent, ventZ);
        vent.rotation.set(Math.PI * 0.5, 0, a - Math.PI * 0.5);
        spinPivot.add(vent);

        const glow = makeMesh(`bomb_vent_ember_${i + 1}`, ventGlowGeo, matEmber, false);
        glow.position.set(Math.cos(a) * (rVent + 0.003 * S), Math.sin(a) * (rVent + 0.003 * S), ventZ);
        glow.rotation.set(Math.PI * 0.5, 0, a - Math.PI * 0.5);
        spinPivot.add(glow);
    }
    ventGeo.dispose();
    ventGlowGeo.dispose();

    const ribGeo = makeRoundedBox(0.018 * S, 0.018 * S, hullSpan * 0.42, 0.004 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rib = makeMesh(`bomb_hull_rib_${i + 1}`, ribGeo, matIron);
        rib.position.set(Math.cos(a) * (L.rBody - 0.004 * S), Math.sin(a) * (L.rBody - 0.004 * S), L.hullMidZ);
        rib.rotation.z = a;
        spinPivot.add(rib);
    }
    ribGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0085 * S, 0.014 * S, 8);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const rv = makeMesh(`bomb_waist_rivet_${i + 1}`, rivetGeo, matBrass);
        rv.position.set(Math.cos(a) * (L.rBody + 0.002 * S), Math.sin(a) * (L.rBody + 0.002 * S), L.hullMidZ + 0.073 * S);
        rv.rotation.z = a - Math.PI * 0.5;
        spinPivot.add(rv);
    }
    rivetGeo.dispose();

    const shackleGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 8, 16);
    const shackle = markNamedPart(makeMesh('bomb_hoist_shackle', shackleGeo, matSteel));
    shackle.position.set(0, L.rBody * 0.90, L.hullRearZ + hullSpan * 0.22);
    shackle.rotation.y = Math.PI * 0.5;
    spinPivot.add(shackle);
    shackleGeo.dispose();

    const spoolGeo = makeLatheProfile([
        [0, -0.014 * S], [0.018 * S, -0.014 * S], [0.018 * S, -0.008 * S],
        [0.011 * S, -0.006 * S], [0.011 * S, 0.006 * S],
        [0.018 * S, 0.008 * S], [0.018 * S, 0.014 * S], [0, 0.014 * S]
    ], 12);
    spoolGeo.rotateZ(-Math.PI * 0.5);
    const spool = markNamedPart(makeMesh('bomb_lanyard_spool', spoolGeo, matBrass));
    spool.position.set(L.rBody * 0.96, 0, L.hullMidZ - 0.012 * S);
    spinPivot.add(spool);
    spoolGeo.dispose();

    const stencilPlateGeo = makeRoundedBox(0.086 * S, 0.016 * S, 0.106 * S, 0.004 * S, 2, 2.3);
    const stencilPlate = markNamedPart(makeMesh('bomb_stencil_plate', stencilPlateGeo, matIron));
    stencilPlate.position.set(0, L.rBody - 0.002 * S, L.hullMidZ - 0.010 * S);
    spinPivot.add(stencilPlate);
    stencilPlateGeo.dispose();

    const matStencil = makeCanvasDecal('mat_bomb_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B3038';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6B84C';
        for (let x = -h; x < w + h; x += 26) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 13, 0);
            ctx2d.lineTo(x + 28, 22);
            ctx2d.lineTo(x + 15, 22);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(x, h - 22);
            ctx2d.lineTo(x + 13, h - 22);
            ctx2d.lineTo(x + 28, h);
            ctx2d.lineTo(x + 15, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('120MM', w * 0.5, h * 0.42, w * 0.82);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('SIEGE', w * 0.5, h * 0.66, w * 0.82);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.18 });
    mountSurfaceDecal('bomb_caliber_stencil', stencilPlate, matStencil, [0.072 * S, 0.090 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: spinPivot
    });

    if (hasChargeRings) {
        const chargeGeo = makeLatheProfile([
            [L.rBoom * 0.94, 0],
            [L.rBoom * 1.48, 0.006 * S],
            [L.rBoom * 1.54, 0.017 * S],
            [L.rBoom * 1.48, 0.028 * S],
            [L.rBoom * 0.94, 0.034 * S]
        ], 16);
        chargeGeo.rotateX(Math.PI * 0.5);
        const chargeStartZ = L.boomStartZ + L.finLen + 0.006 * S;
        const chargeStep = Math.max(0.038 * S, (L.boomEndZ - chargeStartZ - 0.038 * S) / 2.2);
        for (let i = 0; i < 3; i++) {
            const cz = chargeStartZ + i * chargeStep;
            if (cz + 0.034 * S <= L.boomEndZ + 0.01 * S) {
                const bag = markNamedPart(makeMesh(`bomb_charge_ring_${i + 1}`, chargeGeo, matCharge));
                bag.position.set(0, 0, cz);
                spinPivot.add(bag);
            }
        }
        chargeGeo.dispose();

        const wrapPts = [];
        const wrapLen = Math.max(0.06 * S, L.boomEndZ - chargeStartZ - 0.012 * S);
        for (let k = 0; k <= 24; k++) {
            const t = k / 24;
            const ang = t * Math.PI * 5;
            const rWrap = L.rBoom * 1.52;
            wrapPts.push([Math.cos(ang) * rWrap, Math.sin(ang) * rWrap, chargeStartZ + 0.006 * S + t * wrapLen]);
        }
        const wrapGeo = makeTaperedTube(wrapPts, 0.007 * S, 24, 6, { profile: 'strap' });
        spinPivot.add(markNamedPart(makeMesh('bomb_charge_lacing', wrapGeo, matLeather)));
        wrapGeo.dispose();
    }

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0],
        [L.finLen * 0.92, 0],
        [L.finLen * 0.72, L.finSpan * 0.82],
        [L.finLen * 0.48, L.finSpan],
        [0.012 * S, L.finSpan],
        [0, L.finSpan * 0.86]
    ], 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S }));

    const bracketGeo = makeRoundedBox(0.018 * S, 0.022 * S, L.finLen * 0.62, 0.003 * S, 1, 2.3);
    for (let i = 0; i < finCount; i++) {
        const ang = (i / finCount) * Math.PI * 2;
        const fin = markNamedPart(makeMesh(`bomb_stabilizer_fin_${i + 1}`, finGeo, matSteel));
        fin.rotation.order = 'ZYX';
        fin.rotation.set(0, 0.065, ang - Math.PI * 0.5);
        fin.position.set(Math.cos(ang) * L.rBoom * 0.85, Math.sin(ang) * L.rBoom * 0.85, L.boomStartZ + 0.014 * S);
        spinPivot.add(fin);

        const br = makeMesh(`bomb_fin_bracket_${i + 1}`, bracketGeo, matBrass);
        br.rotation.z = ang - Math.PI * 0.5;
        br.position.set(Math.cos(ang) * (L.rBoom + 0.002 * S), Math.sin(ang) * (L.rBoom + 0.002 * S), L.boomStartZ + L.finLen * 0.44);
        spinPivot.add(br);
    }
    finGeo.dispose();
    bracketGeo.dispose();

    const shroudZ0 = L.boomStartZ + 0.016 * S;
    const shroudZ1 = L.boomStartZ + 0.074 * S;
    const shroudGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rShroudIn, shroudZ0],
        [L.rShroudOut, shroudZ0 + 0.004 * S],
        [L.rShroudOut, shroudZ1 - 0.004 * S],
        [L.rShroudIn, shroudZ1],
        [L.rShroudIn, shroudZ0]
    ], 24));
    shroudGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('bomb_tail_shroud', shroudGeo, matIron)));
    shroudGeo.dispose();

    const nozzleGeo = makeRecessedPanel(L.rBoom * 1.92, L.rBoom * 1.92, 0.036 * S, 0.011 * S, 0.022 * S, 0.004 * S);
    const nozzle = markNamedPart(makeMesh('bomb_rear_nozzle', nozzleGeo, matBrass));
    nozzle.rotation.y = Math.PI;
    nozzle.position.set(0, 0, L.boomStartZ - 0.006 * S);
    spinPivot.add(nozzle);
    nozzleGeo.dispose();

    const primerGeo = makeLatheProfile([
        [0, 0], [L.rBoom * 0.56, 0], [L.rBoom * 0.52, 0.012 * S], [0, 0.014 * S]
    ], 12);
    primerGeo.rotateX(Math.PI * 0.5);
    const primerEmber = markNamedPart(makeMesh('bomb_nozzle_ember', primerGeo, matEmber, false));
    primerEmber.position.set(0, 0, L.boomStartZ - 0.008 * S);
    spinPivot.add(primerEmber);
    primerGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreRingGeo = new THREE.TorusGeometry(L.rCollar * 1.24, 0.0065 * S, 8, 20);
    corePivot.add(markNamedPart(makeMesh('bomb_core_ring', coreRingGeo, matEmber, false)));
    coreRingGeo.dispose();

    const studGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5;
        const st = makeMesh(`bomb_core_stud_${i + 1}`, studGeo, matEmber, false);
        st.position.set(Math.cos(a) * L.rCollar * 1.26, Math.sin(a) * L.rCollar * 1.26, 0);
        corePivot.add(st);
    }
    studGeo.dispose();

    addSocket('nose_hit', animGroup, [0, 0, L.noseTipZ], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, L.tailTipZ], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_projectile_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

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