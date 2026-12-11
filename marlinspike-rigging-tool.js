// Asset: marlinspike_rigging_tool | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi maritime marlinspike rigging tool with shackle-key bolster, compass medallions, storm-glass core, and skinned hemp lanyard.

export const meta = {
    id: 'marlinspike_rigging_tool',
    name: 'Marlinspike Rigging Tool',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'rigging_tool', 'energy_core'],
    sceneTags: ['tool', 'marlinspike', 'rigging', 'nautical', 'pirate', 'maritime', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'brass_teak', options: ['brass_teak', 'forged_iron', 'gilded_captain'] },
        spikeLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.46, step: 0.02 },
        bolsterWidth: { type: 'number', group: 'proportion', default: 0.15, min: 0.11, max: 0.21, step: 0.02 },
        hasShackleKey: { type: 'boolean', group: 'structure', default: true },
        hasLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: "Bosun's Rigging Spike", values: { finish: 'brass_teak', spikeLength: 0.34, bolsterWidth: 0.15, hasShackleKey: true, hasLanyard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Deck Fid', values: { finish: 'forged_iron', spikeLength: 0.24, bolsterWidth: 0.11, hasShackleKey: false, hasLanyard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Cable Spike', values: { finish: 'gilded_captain', spikeLength: 0.46, bolsterWidth: 0.21, hasShackleKey: true, hasLanyard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Storm-Glass Watch', values: { finish: 'gilded_captain', spikeLength: 0.36, bolsterWidth: 0.15, hasShackleKey: true, hasLanyard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: "Rigger's Cleat Spike", values: { finish: 'forged_iron', spikeLength: 0.32, bolsterWidth: 0.19, hasShackleKey: true, hasLanyard: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['brass_boarding_cutlass', 'nautical_storm_lantern', 'pirate_rope_pulley_block', 'sailor_compass_spyglass'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeRecessedPanel, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['brass_teak', 'forged_iron', 'gilded_captain'], 'brass_teak');
    const spikeLength = clamp(options.spikeLength, 0.24, 0.46, 0.34);
    const bolsterWidth = clamp(options.bolsterWidth, 0.11, 0.21, 0.15);
    const hasShackleKey = options.hasShackleKey !== undefined ? Boolean(options.hasShackleKey) : true;
    const hasLanyard = options.hasLanyard !== undefined ? Boolean(options.hasLanyard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, spikeLength, bolsterWidth, hasShackleKey, hasLanyard, nightMode, scale: S });

    inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'gilded_captain' ? 'legendary' : (finish === 'brass_teak' ? 'rare' : 'uncommon')
    });

    const PALETTES = {
        brass_teak: {
            spike: '#B8C4D0', brass: '#D4A24C', iron: '#3A414A',
            wood: '#8C5B34', rope: '#C8B088', glow: '#00E5FF', decalBg: '#2C3440'
        },
        forged_iron: {
            spike: '#8F9AA6', brass: '#9E8558', iron: '#2C313A',
            wood: '#5E3D24', rope: '#A89474', glow: '#FF9E2C', decalBg: '#232830'
        },
        gilded_captain: {
            spike: '#DCE6F0', brass: '#E3B452', iron: '#303946',
            wood: '#6E3B26', rope: '#DFCCA4', glow: '#38F2FF', decalBg: '#1F2B3D'
        }
    };
    const pal = PALETTES[finish] || PALETTES.brass_teak;

    const L = strictLayout({
        S,
        gripLen: 0.21 * S,
        rGrip: 0.026 * S,
        bolsterW: bolsterWidth * S,
        bolsterH: 0.068 * S,
        bolsterThickX: 0.056 * S,
        rBolsterCollar: 0.036 * S,
        rMedallion: 0.026 * S,
        spikeLen: spikeLength * S,
        rSpikeBase: 0.024 * S,
        rSpikeMid: 0.015 * S,
        rSpikeTip: 0.0055 * S,
        rPommel: 0.032 * S,
        lanyardLen: 0.135 * S
    });

    const matSpike = makeMat('mat_spike_steel', 'metal_hardware', {
        color: pal.spike, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_naval_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matWood = makeMat('mat_teak_handle', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matRope = makeMat('mat_hemp_cord', 'cloth_accent', {
        color: pal.rope, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGem = makeMat('mat_storm_glass', 'emissive_core', {
        color: pal.glow, roughness: 0.10, metalness: 0.12,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.32,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.brass_teak;
        if (matByName.mat_spike_steel) matByName.mat_spike_steel.color.set(p.spike);
        if (matByName.mat_naval_brass) matByName.mat_naval_brass.color.set(p.brass);
        if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
        if (matByName.mat_teak_handle) matByName.mat_teak_handle.color.set(p.wood);
        if (matByName.mat_hemp_cord) matByName.mat_hemp_cord.color.set(p.rope);
        if (matByName.mat_storm_glass) {
            matByName.mat_storm_glass.color.set(p.glow);
            setDayEmissive(matByName.mat_storm_glass, p.glow, 0.32);
            setNightEmissive(matByName.mat_storm_glass, p.glow, 1.55);
        }
    });

    // 1. Ergonomic Teak Handle + Hemp Cord Whipping (grip centered strictly at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matWood, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'ribbed_wood', name: 'marlinspike_handle'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const whipGeo = wrapRibbonOnSurface(
        (y, t) => L.rGrip * (1.04 + 0.12 * Math.sin(t * Math.PI)),
        -L.gripLen * 0.32, L.gripLen * 0.32,
        { turns: 5.5, samples: 72, thickness: 0.0045 * S, width: 0.011 * S, embed: 0.002 * S, profile: 'round' }
    );
    const whipMesh = markNamedPart(makeMesh('grip_hemp_whipping', whipGeo, matRope));
    animGroup.add(whipMesh);
    whipGeo.dispose();

    // 2. Stepped Naval Brass Bolster Collar + Forged Iron Tang Block
    const bolsterY = gripRes.topY + 0.014 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S],
        [L.rGrip * 1.16, -0.018 * S],
        [L.rBolsterCollar, -0.006 * S],
        [L.rBolsterCollar * 1.06, 0.012 * S],
        [L.rBolsterCollar * 0.96, 0.026 * S],
        [0, 0.026 * S]
    ], 16), 0.12);
    const collarMesh = markNamedPart(makeMesh('bolster_brass_collar', collarGeo, matBrass));
    collarMesh.position.set(0, bolsterY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const hexPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        hexPts.push([Math.cos(a) * L.rBolsterCollar * 1.12, Math.sin(a) * L.rBolsterCollar * 1.12]);
    }
    const hexNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.022 * S, 0.004 * S, {
        axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.14);
    const hexNut = markNamedPart(makeMesh('bolster_hex_ferrule', hexNutGeo, matIron));
    hexNut.position.set(0, bolsterY + 0.028 * S, 0);
    animGroup.add(hexNut);
    hexNutGeo.dispose();

    const tangBlockY = bolsterY + 0.056 * S;
    const tangBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.bolsterThickX, L.bolsterH, L.rBolsterCollar * 2.15, 0.010 * S, 2, 2.45
    ), 0.12);
    const tangBlock = markNamedPart(makeMesh('bolster_tang_housing', tangBlockGeo, matIron));
    tangBlock.position.set(0, tangBlockY, 0);
    animGroup.add(tangBlock);
    tangBlockGeo.dispose();

    // 3. Dual-Side Maritime Compass & Anchor Medallions (4-View Detail)
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rMedallion * 1.14, 0],
        [L.rMedallion * 1.14, 0.007 * S],
        [L.rMedallion * 0.96, 0.011 * S],
        [0, 0.011 * S]
    ], 18), 0.12);
    const compassMat = makeCanvasDecal('mat_compass_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.decalBg, primaryColor: pal.brass, accentColor: pal.glow
        });
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.35, clipCircle: true });
    const anchorMat = makeCanvasDecal('mat_anchor_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
            bgColor: pal.decalBg, primaryColor: pal.brass, accentColor: pal.spike
        });
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.35, clipCircle: true });

    const decalDia = L.rMedallion * 0.96 * 1.76;
    for (const sx of [1, -1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bezel = makeMesh(`bolster_medallion_bezel_${tag}`, bezelGeo, matBrass);
        bezel.position.set(sx * (L.bolsterThickX * 0.46), tangBlockY, 0);
        bezel.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(bezel);

        mountSurfaceDecal(
            sx > 0 ? 'bolster_compass_decal' : 'bolster_anchor_decal',
            bezel,
            sx > 0 ? compassMat : anchorMat,
            [decalDia, decalDia],
            { face: sx > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup }
        );
    }
    bezelGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0068 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`bolster_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.bolsterThickX * 0.48), tangBlockY - L.bolsterH * 0.32, sz * (L.rBolsterCollar * 0.74));
            animGroup.add(riv);
        }
    }

    // 4. Optional Asymmetric Brass Shackle-Key Guard & Thumb-Stop Spur (Structure Knob)
    if (hasShackleKey) {
        const hw = L.bolsterW * 0.5;
        const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-hw * 0.72, -0.018 * S],
            [0, -0.026 * S],
            [hw * 0.65, -0.022 * S],
            [hw, -0.006 * S],
            [hw * 0.96, 0.024 * S],
            [hw * 0.42, 0.032 * S],
            [0, 0.028 * S],
            [-hw * 0.56, 0.026 * S],
            [-hw * 0.84, 0.008 * S]
        ], L.bolsterThickX * 0.72, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
        const guardMesh = markNamedPart(makeMesh('shackle_key_guard', guardGeo, matBrass));
        guardMesh.position.set(0, tangBlockY, 0);
        animGroup.add(guardMesh);
        guardGeo.dispose();

        // Recessed shackle-key wrench slot on the +Z extended ear
        const slotGeo = makeRecessedPanel(
            L.bolsterThickX * 0.86, 0.026 * S, hw * 0.52, 0.006 * S, 0.008 * S, 0.003 * S, { upAxis: '+x' }
        );
        const slotMesh = markNamedPart(makeMesh('shackle_key_wrench_slot', slotGeo, matIron));
        slotMesh.position.set(0.004 * S, tangBlockY + 0.004 * S, hw * 0.58);
        animGroup.add(slotMesh);
        slotGeo.dispose();

        // Reinforced brass end bumper + thumb-cleat cap
        const capFwdGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterThickX * 0.82, 0.034 * S, 0.026 * S, 0.007 * S, 2, 2.4), 0.12);
        const capFwd = makeMesh('shackle_key_nose_cap', capFwdGeo, matIron);
        capFwd.position.set(0, tangBlockY + 0.006 * S, hw - 0.006 * S);
        animGroup.add(capFwd);
        capFwdGeo.dispose();

        const spurGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterThickX * 0.78, 0.028 * S, 0.024 * S, 0.007 * S, 2, 2.4), 0.12);
        const spurBack = makeMesh('shackle_cleat_spur', spurGeo, matIron);
        spurBack.position.set(0, tangBlockY + 0.004 * S, -hw * 0.76);
        animGroup.add(spurBack);
        spurGeo.dispose();

        for (const sx of [-1, 1]) {
            const kRiv = makeMesh(`shackle_key_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSpike);
            kRiv.position.set(sx * (L.bolsterThickX * 0.40), tangBlockY + 0.004 * S, -hw * 0.48);
            animGroup.add(kRiv);
        }
    }
    rivetGeo.dispose();

    // 5. Storm-Glass Energy Core & Protective Brass Cage (core_pivot)
    const coreY = tangBlockY + L.bolsterH * 0.52;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
    corePivot.add(makeMesh('storm_glass_core', gemGeo, matGem, false));
    gemGeo.dispose();

    for (const sz of [-1, 1]) {
        const cageGeo = makeTaperedTube([
            [0, coreY - 0.018 * S, sz * 0.022 * S],
            [0, coreY, sz * 0.029 * S],
            [0, coreY + 0.020 * S, sz * 0.021 * S]
        ], [0.0055 * S, 0.0065 * S, 0.0055 * S], 10, 8, { profile: 'round' });
        animGroup.add(makeMesh(`core_cage_rib_${sz > 0 ? 'f' : 'b'}`, cageGeo, matBrass));
        cageGeo.dispose();
    }

    // 6. Forged Tapered Marlinspike Shaft (Octagonal-to-Conical Loft + Splicing Fullers + Gauge Rings)
    const spikeBaseY = coreY + 0.018 * S;
    const shoulderGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S],
        [L.rSpikeBase * 1.38, -0.008 * S],
        [L.rSpikeBase * 1.24, 0.014 * S],
        [L.rSpikeBase * 1.04, 0.028 * S],
        [0, 0.028 * S]
    ], 16), 0.14);
    const shoulderMesh = markNamedPart(makeMesh('spike_shoulder_collar', shoulderGeo, matBrass));
    shoulderMesh.position.set(0, spikeBaseY, 0);
    animGroup.add(shoulderMesh);
    shoulderGeo.dispose();

    const octProfile = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octProfile.push([Math.cos(a), Math.sin(a)]);
    }
    const spikeStartY = spikeBaseY + 0.022 * S;
    const spikeEndY = spikeStartY + L.spikeLen;
    const spikeGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [
            [0, spikeStartY, 0],
            [0, spikeStartY + L.spikeLen * 0.28, 0.003 * S],
            [0, spikeStartY + L.spikeLen * 0.68, 0.008 * S],
            [0, spikeEndY - 0.026 * S, 0.012 * S]
        ],
        [
            { t: 0.0, profile: octProfile, scaleX: L.rSpikeBase * 1.08, scaleY: L.rSpikeBase * 1.14 },
            { t: 0.30, profile: octProfile, scaleX: L.rSpikeMid * 1.18, scaleY: L.rSpikeMid * 1.24 },
            { t: 0.72, profile: 'circle', scaleX: L.rSpikeMid * 0.72, scaleY: L.rSpikeMid * 0.78 },
            { t: 1.0, profile: 'circle', scaleX: L.rSpikeTip * 1.25, scaleY: L.rSpikeTip * 1.25 }
        ],
        { tubularSeg: 18, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
    ), 0.15);
    const spikeMesh = markNamedPart(makeMesh('marlinspike_main_shaft', spikeGeo, matSpike));
    animGroup.add(spikeMesh);
    spikeGeo.dispose();

    // Polished rounded vinyl fid tip cap
    const tipCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.006 * S],
        [L.rSpikeTip * 1.24, -0.006 * S],
        [L.rSpikeTip * 0.92, 0.012 * S],
        [L.rSpikeTip * 0.42, 0.024 * S],
        [0, 0.028 * S]
    ], 12), 0.14);
    const tipCap = markNamedPart(makeMesh('marlinspike_tip_cap', tipCapGeo, matSpike));
    tipCap.position.set(0, spikeEndY - 0.026 * S, 0.012 * S);
    animGroup.add(tipCap);
    tipCapGeo.dispose();

    // Recessed dark iron splicing-groove inlays along +/-X flanks
    for (const sx of [-1, 1]) {
        const fullerGeo = makeTaperedTube([
            [sx * (L.rSpikeBase * 0.88), spikeStartY + 0.022 * S, 0.001 * S],
            [sx * (L.rSpikeMid * 1.05), spikeStartY + L.spikeLen * 0.28, 0.003 * S],
            [sx * (L.rSpikeMid * 0.68), spikeStartY + L.spikeLen * 0.56, 0.0065 * S]
        ], [0.0042 * S, 0.0036 * S, 0.0022 * S], 12, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`spike_splicing_groove_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matIron));
        fullerGeo.dispose();
    }

    // 3 Stepped Brass Rope-Gauge Measurement Bands
    const gaugeFracs = [0.08, 0.17, 0.26];
    for (const [idx, frac] of gaugeFracs.entries()) {
        const gy = spikeStartY + L.spikeLen * frac;
        const gz = 0.012 * S * frac;
        const rBand = L.rSpikeBase * (1.12 - frac * 1.05) + 0.0035 * S;
        const bandGeo = new THREE.TorusGeometry(rBand, 0.0034 * S, 6, 16);
        const band = makeMesh(`spike_gauge_band_${idx + 1}`, bandGeo, matBrass);
        band.position.set(0, gy, gz);
        band.rotation.x = Math.PI * 0.5;
        animGroup.add(band);
        bandGeo.dispose();
    }

    // 7. Chunky Brass Pommel End-Cap + Bail Lug + Optional Shackle & Skinned Hemp Lanyard
    const pommelY = gripRes.pommelBottomY;
    const pommelCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.026 * S],
        [L.rPommel * 0.72, -0.026 * S],
        [L.rPommel * 1.04, -0.010 * S],
        [L.rPommel * 0.92, 0.012 * S],
        [0, 0.012 * S]
    ], 16), 0.12);
    const pommelCap = markNamedPart(makeMesh('pommel_brass_cap', pommelCapGeo, matBrass));
    pommelCap.position.set(0, pommelY, 0);
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const bailGeo = new THREE.TorusGeometry(0.015 * S, 0.005 * S, 6, 14);
    const pommelBail = markNamedPart(makeMesh('pommel_bail_ring', bailGeo, matBrass));
    pommelBail.position.set(0, pommelY - 0.032 * S, 0);
    animGroup.add(pommelBail);
    bailGeo.dispose();

    if (hasLanyard) {
        // Miniature D-Shackle + Clevis Pin hanging from pommel bail
        const shackleTopY = pommelY - 0.042 * S;
        const shackleBowGeo = makeTaperedTube([
            [-0.011 * S, shackleTopY, 0],
            [-0.014 * S, shackleTopY - 0.016 * S, 0],
            [0, shackleTopY - 0.026 * S, 0],
            [0.014 * S, shackleTopY - 0.016 * S, 0],
            [0.011 * S, shackleTopY, 0]
        ], 0.0042 * S, 12, 8, { profile: 'round' });
        animGroup.add(makeMesh('pommel_d_shackle_bow', shackleBowGeo, matIron));
        shackleBowGeo.dispose();

        const pinGeo = makeLatheProfile([
            [0, -0.018 * S],
            [0.0055 * S, -0.018 * S],
            [0.0055 * S, -0.013 * S],
            [0.0038 * S, -0.013 * S],
            [0.0038 * S, 0.015 * S],
            [0.0068 * S, 0.015 * S],
            [0.0068 * S, 0.020 * S],
            [0, 0.020 * S]
        ], 10);
        const shacklePin = makeMesh('pommel_shackle_pin', pinGeo, matBrass);
        shacklePin.position.set(0, shackleTopY, 0);
        shacklePin.rotation.z = -Math.PI * 0.5;
        animGroup.add(shacklePin);
        pinGeo.dispose();

        // Skinned Braided Hemp Lanyard (tassel_pivot -> tassel_1..3_bone)
        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, shackleTopY - 0.022 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('sailor_hemp_lanyard', [
            [0, 0, 0],
            [0.007 * S, -L.lanyardLen * 0.45, -0.008 * S],
            [0.012 * S, -L.lanyardLen, -0.014 * S]
        ], [0.0085 * S, 0.0095 * S, 0.0075 * S], matRope, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'round'
        });
        for (const b of lanyard.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }

        // Monkey-fist stopper knot + brass seizing collar on lanyard tipBone
        const knotGeo = makeSmoothBlob(0.017 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, seed: 17 });
        const knotBall = makeMesh('lanyard_monkey_fist', knotGeo, matRope);
        knotBall.position.set(lanyard.tipLocalPos[0], lanyard.tipLocalPos[1] - 0.008 * S, lanyard.tipLocalPos[2]);
        lanyard.tipBone.add(knotBall);
        knotGeo.dispose();

        const seizingGeo = new THREE.TorusGeometry(0.010 * S, 0.0035 * S, 6, 12);
        const seizing = makeMesh('lanyard_seizing_collar', seizingGeo, matBrass);
        seizing.position.set(lanyard.tipLocalPos[0], lanyard.tipLocalPos[1] + 0.006 * S, lanyard.tipLocalPos[2]);
        seizing.rotation.x = Math.PI * 0.5;
        lanyard.tipBone.add(seizing);
        seizingGeo.dispose();
    }

    // 8. Standard Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, spikeEndY + 0.002 * S, 0.012 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_marlinspike_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}