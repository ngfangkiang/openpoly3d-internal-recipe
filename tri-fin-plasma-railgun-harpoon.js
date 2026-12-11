// Asset: tri_fin_plasma_railgun_harpoon | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// Archetype: projectile_ammo (#7) | Rig: projectile_flight | 4-Stage Precision Sci-Fi Railgun Harpoon
// Stages: Barbed/Lance Tungsten Warhead -> Rail Sabot Collar & Plasma Core -> Twin-Rail Fuselage -> Canted Tri-Fin & Thruster

export const meta = {
    id: 'tri_fin_plasma_railgun_harpoon',
    name: 'Tri-Fin Plasma Railgun Harpoon',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'harpoon', 'railgun', 'plasma', 'scifi_trooper', 'trifin', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ion_cobalt', options: ['ion_cobalt', 'crimson_rail', 'hazard_amber'] },
        warheadStyle: { type: 'select', group: 'structure', default: 'barbed_harpoon', options: ['barbed_harpoon', 'armor_piercing', 'plasma_lance'] },
        shaftLength: { type: 'number', group: 'proportion', default: 0.94, min: 0.74, max: 1.10, step: 0.06 },
        finCount: { type: 'number', group: 'structure', default: 3, min: 3, max: 4, step: 1 },
        hasPlasmaCoils: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ion Tri-Fin Harpoon',
            values: { colorway: 'ion_cobalt', warheadStyle: 'barbed_harpoon', shaftLength: 0.94, finCount: 3, hasPlasmaCoils: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact AP Dart',
            values: { colorway: 'hazard_amber', warheadStyle: 'armor_piercing', shaftLength: 0.74, finCount: 3, hasPlasmaCoils: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Heavy Quad-Fin Lance',
            values: { colorway: 'crimson_rail', warheadStyle: 'plasma_lance', shaftLength: 1.10, finCount: 4, hasPlasmaCoils: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Overcharged Plasma Bolt',
            values: { colorway: 'ion_cobalt', warheadStyle: 'barbed_harpoon', shaftLength: 0.98, finCount: 3, hasPlasmaCoils: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Quad-Fin Breaker Spear',
            values: { colorway: 'crimson_rail', warheadStyle: 'armor_piercing', shaftLength: 0.86, finCount: 4, hasPlasmaCoils: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['plasma_railgun_launcher', 'orbital_harpooneer_trooper', 'ion_impact_shockwave_vfx', 'magnetic_harpoon_ammo_crate'],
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

    const colorway = pick(options.colorway, ['ion_cobalt', 'crimson_rail', 'hazard_amber'], 'ion_cobalt');
    const warheadStyle = pick(options.warheadStyle, ['barbed_harpoon', 'armor_piercing', 'plasma_lance'], 'barbed_harpoon');
    const shaftLength = clamp(options.shaftLength, 0.74, 1.10, 0.94);
    const finCount = clampInt(options.finCount, 3, 4, 3);
    const hasPlasmaCoils = options.hasPlasmaCoils !== undefined ? Boolean(options.hasPlasmaCoils) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, warheadStyle, shaftLength, finCount, hasPlasmaCoils, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: 'epic',
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        ion_cobalt: {
            armor: '#2D4E7E',
            steel: '#C2CDD8',
            trim: '#353C46',
            copper: '#D49A48',
            wrap: '#262C35',
            fin: '#3A66A6',
            glass: '#8FD3F4',
            plasma: '#00E5FF',
            stencilBg: '#1C2838',
            stencilAccent: '#00E5FF'
        },
        crimson_rail: {
            armor: '#8E2A38',
            steel: '#CFD7E0',
            trim: '#2E323A',
            copper: '#E0A84B',
            wrap: '#242228',
            fin: '#B53848',
            glass: '#FFB8C8',
            plasma: '#FF3B6B',
            stencilBg: '#2B181E',
            stencilAccent: '#FF3B6B'
        },
        hazard_amber: {
            armor: '#C88424',
            steel: '#B8C4D0',
            trim: '#343A42',
            copper: '#D4A24C',
            wrap: '#2A2D32',
            fin: '#D9962B',
            glass: '#FFE099',
            plasma: '#FF9E2C',
            stencilBg: '#2D2618',
            stencilAccent: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ion_cobalt;

    const L = strictLayout({
        S,
        len: shaftLength * S,
        halfL: shaftLength * 0.5 * S,
        rShaft: 0.022 * S,
        rCollar: 0.044 * S,
        rNozzle: 0.036 * S,
        rCoreRing: 0.062 * S,
        headLen: 0.25 * S,
        collarLen: 0.12 * S,
        finLen: 0.22 * S,
        finSpan: 0.095 * S,
        nozzleLen: 0.075 * S
    });

    const shaftStartZ = -L.halfL + L.nozzleLen;
    const shaftEndZ = L.halfL - L.headLen;
    const collarZ = shaftEndZ - L.collarLen * 0.45;

    const matArmor = makeMat('mat_harpoon_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.44,
        metalness: 0.14,
        microKind: 'panel_lines',
        aoAxis: 'radial_y'
    });
    const matSteel = makeMat('mat_harpoon_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matTrim = makeMat('mat_harpoon_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.72,
        metalness: 0.08,
        microKind: 'carbon_weave',
        aoAxis: 'uniform'
    });
    const matCopper = makeMat('mat_harpoon_copper', 'metal_hardware', {
        color: pal.copper,
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.88,
        aoAxis: 'radial_y'
    });
    const matWrap = makeMat('mat_harpoon_wrap', 'cloth_accent', {
        color: pal.wrap,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'knurled_grip',
        aoAxis: 'uniform'
    });
    const matFin = makeMat('mat_harpoon_fin', 'primary_surface', {
        color: pal.fin,
        roughness: 0.42,
        metalness: 0.18,
        microKind: 'panel_lines',
        aoAxis: 'uniform'
    });
    const matGlass = makeMat('mat_harpoon_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.16,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matPlasma = makeMat('mat_harpoon_plasma', 'emissive_core', {
        color: pal.plasma,
        roughness: 0.10,
        metalness: 0.12,
        emissive: pal.plasma,
        emissiveIntensity: nightMode ? 1.65 : 0.48,
        dayEmissive: pal.plasma,
        dayEmissiveIntensity: 0.48,
        nightEmissive: pal.plasma,
        nightEmissiveIntensity: 1.65
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ion_cobalt;
        if (matByName.mat_harpoon_armor) matByName.mat_harpoon_armor.color.set(p.armor);
        if (matByName.mat_harpoon_steel) matByName.mat_harpoon_steel.color.set(p.steel);
        if (matByName.mat_harpoon_trim) matByName.mat_harpoon_trim.color.set(p.trim);
        if (matByName.mat_harpoon_copper) matByName.mat_harpoon_copper.color.set(p.copper);
        if (matByName.mat_harpoon_wrap) matByName.mat_harpoon_wrap.color.set(p.wrap);
        if (matByName.mat_harpoon_fin) matByName.mat_harpoon_fin.color.set(p.fin);
        if (matByName.mat_harpoon_glass) matByName.mat_harpoon_glass.color.set(p.glass);
        if (matByName.mat_harpoon_plasma) {
            matByName.mat_harpoon_plasma.color.set(p.plasma);
            setDayEmissive(matByName.mat_harpoon_plasma, p.plasma, 0.48);
            setNightEmissive(matByName.mat_harpoon_plasma, p.plasma, 1.65);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: roleProfile.idleMotion
    }));

    // ---- Stage 3: Tapered Multi-Step Railgun Fuselage ----
    const shaftGeo = makeLatheProfile([
        [0, shaftStartZ],
        [L.rShaft * 1.08, shaftStartZ],
        [L.rShaft * 1.18, shaftStartZ + 0.08 * S],
        [L.rShaft * 0.96, shaftStartZ + L.finLen + 0.02 * S],
        [L.rShaft * 1.28, -0.02 * S],
        [L.rShaft * 1.32, 0.08 * S],
        [L.rShaft * 1.12, collarZ - 0.03 * S],
        [L.rShaft * 1.20, shaftEndZ + 0.02 * S],
        [0, shaftEndZ + 0.02 * S]
    ], 16);
    shaftGeo.rotateX(Math.PI * 0.5);
    const mainShaft = markNamedPart(makeMesh('harpoon_main_fuselage', shaftGeo, matArmor));
    spinPivot.add(mainShaft);
    shaftGeo.dispose();

    // ---- Stage 2: Accelerator Collar, Heat-Sinks & Magnetic Sabot Shoes ----
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaft * 1.15, 0],
        [L.rCollar * 0.96, 0.016 * S],
        [L.rCollar, L.collarLen * 0.36],
        [L.rCollar * 0.88, L.collarLen * 0.48],
        [L.rCollar * 1.04, L.collarLen * 0.62],
        [L.rCollar * 0.98, L.collarLen * 0.86],
        [L.rShaft * 1.35, L.collarLen],
        [0, L.collarLen]
    ], 14), 0.14);
    collarGeo.rotateX(Math.PI * 0.5);
    const collar = markNamedPart(makeMesh('harpoon_accel_collar', collarGeo, matTrim));
    collar.position.set(0, 0, collarZ - L.collarLen * 0.35);
    spinPivot.add(collar);
    collarGeo.dispose();

    const ventGeo = makeRecessedPanel(0.028 * S, 0.062 * S, 0.018 * S, 0.005 * S, 0.009 * S, 0.002 * S);
    const sabotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, 0.14 * S, 0.004 * S, 1, 2.3), 0.14);
    const canardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0],
        [0.056 * S, 0],
        [0.032 * S, 0.034 * S],
        [0.008 * S, 0.026 * S]
    ], 0.006 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.003 * S }), 0.14);

    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2;
        const vent = makeMesh(`harpoon_heatsink_vent_${i + 1}`, ventGeo, matCopper);
        vent.position.set(Math.cos(ang) * (L.rCollar * 0.90), Math.sin(ang) * (L.rCollar * 0.90), collarZ + 0.012 * S);
        vent.rotation.set(Math.PI * 0.5, 0, ang - Math.PI * 0.5);
        spinPivot.add(vent);

        const sabotAng = ang + Math.PI / 3;
        const sabot = makeMesh(`harpoon_rail_sabot_${i + 1}`, sabotGeo, matCopper);
        sabot.position.set(Math.cos(sabotAng) * (L.rShaft * 1.44), Math.sin(sabotAng) * (L.rShaft * 1.44), collarZ - 0.04 * S);
        sabot.rotation.z = sabotAng;
        spinPivot.add(sabot);

        const canard = makeMesh(`harpoon_forward_canard_${i + 1}`, canardGeo, matSteel);
        canard.rotation.order = 'ZYX';
        canard.rotation.set(0, 0, sabotAng);
        canard.position.set(Math.cos(sabotAng) * (L.rCollar * 0.78), Math.sin(sabotAng) * (L.rCollar * 0.78), shaftEndZ - 0.025 * S);
        spinPivot.add(canard);
    }
    ventGeo.dispose();
    sabotGeo.dispose();
    canardGeo.dispose();

    // ---- Stage 1: Sculpted Warhead / Harpoon Tip (Style-Driven) ----
    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.headLen, 0.056 * S, 0.080 * S, 0.024 * S, 0.44), 0.18);
    bladeGeo.rotateX(Math.PI * 0.5);
    const mainBlade = markNamedPart(makeMesh('harpoon_warhead_spear', bladeGeo, matSteel));
    mainBlade.position.set(0, 0, shaftEndZ);
    spinPivot.add(mainBlade);
    bladeGeo.dispose();

    if (warheadStyle === 'barbed_harpoon') {
        const barbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.016 * S],
            [0.088 * S, -0.052 * S],
            [0.068 * S, -0.010 * S],
            [0.052 * S, 0.036 * S],
            [0, 0.115 * S]
        ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S }), 0.16);
        const plasmaInlayGeo = makeRoundedBox(0.010 * S, 0.006 * S, 0.095 * S, 0.002 * S, 1, 2.2);
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2;
            const barb = markNamedPart(makeMesh(`harpoon_toggle_barb_${i + 1}`, barbGeo, matSteel));
            barb.rotation.order = 'ZYX';
            barb.rotation.set(Math.PI * 0.5, 0, ang);
            barb.position.set(0, 0, shaftEndZ + 0.048 * S);
            spinPivot.add(barb);

            const inlay = makeMesh(`harpoon_barb_plasma_${i + 1}`, plasmaInlayGeo, matPlasma, false);
            inlay.position.set(Math.cos(ang) * 0.028 * S, Math.sin(ang) * 0.028 * S, shaftEndZ + 0.085 * S);
            inlay.rotation.z = ang;
            spinPivot.add(inlay);
        }
        barbGeo.dispose();
        plasmaInlayGeo.dispose();
    } else if (warheadStyle === 'armor_piercing') {
        const flukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0],
            [0.046 * S, -0.022 * S],
            [0.038 * S, 0.048 * S],
            [0, 0.135 * S]
        ], 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S }), 0.18);
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const fluke = markNamedPart(makeMesh(`harpoon_ap_fluke_${i + 1}`, flukeGeo, matSteel));
            fluke.rotation.order = 'ZYX';
            fluke.rotation.set(Math.PI * 0.5, 0, ang);
            fluke.position.set(0, 0, shaftEndZ + 0.045 * S);
            spinPivot.add(fluke);
        }
        flukeGeo.dispose();

        const seekerHousingGeo = makeRecessedPanel(0.038 * S, 0.038 * S, 0.032 * S, 0.007 * S, 0.012 * S, 0.003 * S);
        const seekerHousing = markNamedPart(makeMesh('harpoon_seeker_housing', seekerHousingGeo, matTrim));
        seekerHousing.position.set(0, 0, shaftEndZ + 0.018 * S);
        spinPivot.add(seekerHousing);
        seekerHousingGeo.dispose();

        const opticGeo = new THREE.SphereGeometry(0.014 * S, 12, 10);
        const optic = makeMesh('harpoon_seeker_optic', opticGeo, matGlass, false);
        optic.position.set(0, 0, shaftEndZ + 0.034 * S);
        spinPivot.add(optic);
        opticGeo.dispose();
    } else {
        const shroudGeo = makeLatheProfile([
            [0, 0],
            [0.036 * S, 0.012 * S],
            [0.042 * S, 0.085 * S],
            [0.022 * S, 0.175 * S],
            [0, 0.215 * S]
        ], 8);
        shroudGeo.rotateX(Math.PI * 0.5);
        const shroud = markNamedPart(makeMesh('harpoon_plasma_shroud', shroudGeo, matGlass, false));
        shroud.position.set(0, 0, shaftEndZ + 0.015 * S);
        spinPivot.add(shroud);
        shroudGeo.dispose();

        const lanceCoreGeo = makeFaceted(makeLatheProfile([
            [0, 0],
            [0.018 * S, 0.02 * S],
            [0.022 * S, 0.095 * S],
            [0, 0.195 * S]
        ], 6));
        lanceCoreGeo.rotateX(Math.PI * 0.5);
        const lanceCore = markNamedPart(makeMesh('harpoon_plasma_lance_core', lanceCoreGeo, matPlasma, false));
        lanceCore.position.set(0, 0, shaftEndZ + 0.02 * S);
        spinPivot.add(lanceCore);
        lanceCoreGeo.dispose();

        const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0],
            [0.068 * S, -0.028 * S],
            [0.054 * S, 0.088 * S],
            [0.026 * S, 0.165 * S],
            [0.014 * S, 0.140 * S],
            [0.036 * S, 0.065 * S],
            [0, 0.032 * S]
        ], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S }), 0.16);
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2;
            const prong = markNamedPart(makeMesh(`harpoon_lance_prong_${i + 1}`, prongGeo, matCopper));
            prong.rotation.order = 'ZYX';
            prong.rotation.set(Math.PI * 0.5, 0, ang);
            prong.position.set(0, 0, shaftEndZ + 0.018 * S);
            spinPivot.add(prong);
        }
        prongGeo.dispose();
    }

    // ---- Stage 3 Detail: Accelerator Rails, Tether Coil Wrap, Clamps & Stencil ----
    const railLen = (collarZ - shaftStartZ - L.finLen) * 0.92;
    const railMidZ = shaftStartZ + L.finLen + railLen * 0.5;
    const railGeo = makeRoundedBox(0.009 * S, 0.012 * S, railLen, 0.003 * S, 1, 2.4);
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2;
        const rail = makeMesh(`harpoon_accel_rail_${i + 1}`, railGeo, matSteel);
        rail.position.set(Math.cos(ang) * (L.rShaft * 1.24), Math.sin(ang) * (L.rShaft * 1.24), railMidZ);
        rail.rotation.z = ang;
        spinPivot.add(rail);
    }
    railGeo.dispose();

    const wrapPts = [];
    for (let k = 0; k <= 26; k++) {
        const t = k / 26;
        const ang = t * Math.PI * 8;
        const r = L.rShaft * 1.30 + 0.003 * S;
        wrapPts.push([Math.cos(ang) * r, Math.sin(ang) * r, -0.06 * S + t * 0.16 * S]);
    }
    const wrapGeo = makeTaperedTube(wrapPts, 0.0055 * S, 26, 6, { profile: 'strap' });
    spinPivot.add(markNamedPart(makeMesh('harpoon_tether_coil_wrap', wrapGeo, matWrap)));
    wrapGeo.dispose();

    const clampGeo = makeLatheProfile([
        [0, 0],
        [L.rShaft * 1.18, 0],
        [L.rShaft * 1.56, 0.005 * S],
        [L.rShaft * 1.56, 0.024 * S],
        [L.rShaft * 1.18, 0.029 * S],
        [0, 0.029 * S]
    ], 12);
    clampGeo.rotateX(Math.PI * 0.5);
    const boltGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.008 * S, 6);
    for (const [bi, bz] of [[1, -0.09 * S], [2, 0.11 * S], [3, shaftStartZ + L.finLen + 0.015 * S]]) {
        const band = makeMesh(`harpoon_clamp_ring_${bi}`, clampGeo, matTrim);
        band.position.set(0, 0, bz);
        spinPivot.add(band);
        for (let r = 0; r < 3; r++) {
            const ba = (r / 3) * Math.PI * 2 + Math.PI / 6;
            const bolt = makeMesh(`harpoon_clamp_bolt_${bi}_${r + 1}`, boltGeo, matCopper);
            bolt.position.set(Math.cos(ba) * (L.rShaft * 1.56), Math.sin(ba) * (L.rShaft * 1.56), bz + 0.014 * S);
            bolt.rotation.z = ba - Math.PI * 0.5;
            spinPivot.add(bolt);
        }
    }
    clampGeo.dispose();
    boltGeo.dispose();

    const matStencil = makeCanvasDecal('mat_harpoon_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.stencilBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stencilAccent;
        for (let x = -h; x < w + h; x += 28) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 14, 0);
            ctx2d.lineTo(x - 6, h * 0.30);
            ctx2d.lineTo(x - 20, h * 0.30);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RG-03 PLASMA', w * 0.5, h * 0.68, w * 0.88);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.20, transparent: false });
    mountSurfaceDecal('harpoon_hazard_stencil', collar, matStencil, [0.036 * S, 0.052 * S], {
        face: '+y',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: spinPivot
    });

    // ---- Stage 4: Canted Tri-Fin Stabilizers & Recessed Plasma Thruster ----
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0],
        [L.finLen * 0.88, 0],
        [L.finLen, L.finSpan * 0.24],
        [L.finLen * 0.62, L.finSpan],
        [L.finLen * 0.34, L.finSpan * 0.88],
        [L.finLen * 0.24, L.finSpan * 0.56],
        [0.015 * S, L.finSpan * 0.36]
    ], 0.008 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.004 * S }), 0.16);
    const finRootGeo = makeRoundedBox(0.014 * S, 0.016 * S, L.finLen * 0.86, 0.004 * S, 1, 2.3);
    const finGlowGeo = makeRoundedBox(0.005 * S, 0.009 * S, L.finLen * 0.42, 0.002 * S, 1, 2.2);

    for (let i = 0; i < finCount; i++) {
        const ang = (i / finCount) * Math.PI * 2;
        const fin = markNamedPart(makeMesh(`harpoon_stabilizer_fin_${i + 1}`, finGeo, matFin));
        fin.rotation.order = 'ZYX';
        fin.rotation.set(0.078, 0, ang);
        fin.position.set(Math.cos(ang) * (L.rShaft * 0.90), Math.sin(ang) * (L.rShaft * 0.90), shaftStartZ + 0.01 * S);
        spinPivot.add(fin);

        const fillet = makeMesh(`harpoon_fin_root_${i + 1}`, finRootGeo, matTrim);
        fillet.position.set(Math.cos(ang) * (L.rShaft * 1.10), Math.sin(ang) * (L.rShaft * 1.10), shaftStartZ + L.finLen * 0.45);
        fillet.rotation.z = ang;
        spinPivot.add(fillet);

        const finGlow = makeMesh(`harpoon_fin_plasma_edge_${i + 1}`, finGlowGeo, matPlasma, false);
        finGlow.position.set(Math.cos(ang) * (L.rShaft + L.finSpan * 0.64), Math.sin(ang) * (L.rShaft + L.finSpan * 0.64), shaftStartZ + L.finLen * 0.46);
        finGlow.rotation.z = ang;
        spinPivot.add(finGlow);
    }
    finGeo.dispose();
    finRootGeo.dispose();
    finGlowGeo.dispose();

    const nozzleBellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rNozzle * 0.86, 0],
        [L.rNozzle, L.nozzleLen * 0.28],
        [L.rNozzle * 0.82, L.nozzleLen * 0.72],
        [L.rShaft * 1.14, L.nozzleLen],
        [0, L.nozzleLen]
    ], 16), 0.14);
    nozzleBellGeo.rotateX(Math.PI * 0.5);
    const nozzleBell = markNamedPart(makeMesh('harpoon_thruster_bell', nozzleBellGeo, matTrim));
    nozzleBell.position.set(0, 0, -L.halfL);
    spinPivot.add(nozzleBell);
    nozzleBellGeo.dispose();

    const thrusterRecessGeo = makeRecessedPanel(L.rNozzle * 1.65, L.rNozzle * 1.65, 0.028 * S, 0.006 * S, 0.018 * S, 0.003 * S);
    const thrusterRecess = markNamedPart(makeMesh('harpoon_thruster_chamber', thrusterRecessGeo, matSteel));
    thrusterRecess.rotation.y = Math.PI;
    thrusterRecess.position.set(0, 0, -L.halfL + 0.010 * S);
    spinPivot.add(thrusterRecess);
    thrusterRecessGeo.dispose();

    const exhaustCoreGeo = new THREE.CylinderGeometry(L.rNozzle * 0.52, L.rNozzle * 0.36, 0.018 * S, 12);
    exhaustCoreGeo.rotateX(Math.PI * 0.5);
    const exhaustCore = makeMesh('harpoon_thruster_core', exhaustCoreGeo, matPlasma, false);
    exhaustCore.position.set(0, 0, -L.halfL + 0.012 * S);
    spinPivot.add(exhaustCore);
    exhaustCoreGeo.dispose();

    const eyeletGeo = new THREE.TorusGeometry(0.015 * S, 0.004 * S, 8, 14);
    const eyelet = markNamedPart(makeMesh('harpoon_tether_eyelet', eyeletGeo, matCopper));
    eyelet.position.set(0, L.rNozzle * 0.88, -L.halfL + 0.026 * S);
    eyelet.rotation.y = Math.PI * 0.5;
    spinPivot.add(eyelet);
    eyeletGeo.dispose();

    // ---- Optional Counter-Rotating Plasma Induction Core (`core_pivot`) ----
    if (hasPlasmaCoils) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, collarZ + 0.015 * S], {
            role: 'energy_core',
            order: 'XYZ',
            axes: ['z'],
            idleMotion: { spinRpm: -42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const ringGeo = new THREE.TorusGeometry(L.rCoreRing, 0.0065 * S, 8, 18);
        corePivot.add(markNamedPart(makeMesh('harpoon_plasma_coil_ring', ringGeo, matPlasma, false)));
        ringGeo.dispose();

        const bracketGeo = makeRoundedBox(0.014 * S, 0.018 * S, 0.024 * S, 0.003 * S, 1, 2.2);
        const shardGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            const brk = makeMesh(`harpoon_coil_bracket_${i + 1}`, bracketGeo, matCopper);
            brk.position.set(Math.cos(a) * L.rCoreRing, Math.sin(a) * L.rCoreRing, 0);
            brk.rotation.z = a;
            corePivot.add(brk);

            const shard = makeMesh(`harpoon_plasma_capacitor_${i + 1}`, shardGeo, matPlasma, false);
            shard.position.set(Math.cos(a + Math.PI / 3) * (L.rCoreRing + 0.009 * S), Math.sin(a + Math.PI / 3) * (L.rCoreRing + 0.009 * S), 0);
            corePivot.add(shard);
        }
        bracketGeo.dispose();
        shardGeo.dispose();
    }

    // ---- Hardware Contract Sockets & Physics Collider ----
    addSocket('nose_hit', animGroup, [0, 0, shaftEndZ + L.headLen], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, -L.halfL - 0.012 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, {
        name: 'col_projectile_main',
        type: 'capsule',
        axis: 'z',
        parentNode: animGroup,
        layer: 'projectile'
    });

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