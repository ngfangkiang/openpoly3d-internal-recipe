// Asset: nautical_marlinspike | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi sailor's marlinspike with forged shackle-key bolster, compass core, and skinned rope lanyard.
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y tip, +Z shackle slot)

export const meta = {
    id: 'nautical_marlinspike',
    name: 'Nautical Marlinspike',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'nautical_rigging_tool', 'lanyard_chain'],
    sceneTags: ['tool', 'weapon', 'marlinspike', 'nautical', 'pirate', 'sailor', 'rigging', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'brass_steel', options: ['brass_steel', 'weathered_iron', 'gilded_captain'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spikeLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.04 },
        hasShackleKey: { type: 'boolean', group: 'structure', default: true },
        hasRopeLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: "Bosun's Rigging Spike", values: { finish: 'brass_steel', accentColor: '', spikeLength: 0.34, hasShackleKey: true, hasRopeLanyard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Fid Spike', values: { finish: 'weathered_iron', accentColor: '', spikeLength: 0.26, hasShackleKey: false, hasRopeLanyard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: "Captain's Long Spike", values: { finish: 'gilded_captain', accentColor: '', spikeLength: 0.44, hasShackleKey: true, hasRopeLanyard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Watch Spike', values: { finish: 'brass_steel', accentColor: '#00E5FF', spikeLength: 0.36, hasShackleKey: true, hasRopeLanyard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Deckhand Heavy Fid', values: { finish: 'weathered_iron', accentColor: '#FF9E2C', spikeLength: 0.30, hasShackleKey: true, hasRopeLanyard: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['brass_bosun_pipe', 'pirate_cutlass_blade', 'nautical_compass_lantern', 'wooden_rigging_block'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['brass_steel', 'weathered_iron', 'gilded_captain'], 'brass_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spikeLength = clamp(options.spikeLength, 0.26, 0.44, 0.34);
    const hasShackleKey = options.hasShackleKey !== undefined ? Boolean(options.hasShackleKey) : true;
    const hasRopeLanyard = options.hasRopeLanyard !== undefined ? Boolean(options.hasRopeLanyard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, spikeLength, hasShackleKey, hasRopeLanyard, nightMode, scale: S });

    const rarityMap = { weathered_iron: 'rare', brass_steel: 'epic', gilded_captain: 'legendary' };
    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[finish] || 'epic'
    });

    const PALETTES = {
        brass_steel: {
            steel: '#C2CDD8', tip: '#DCE6F0', brass: '#D4A24C', iron: '#3A414A',
            grip: '#5A3A22', rope: '#C8A97E', glow: '#FF9E2C', decalBg: '#2B323C'
        },
        weathered_iron: {
            steel: '#8B95A1', tip: '#B2BCC8', brass: '#9E8256', iron: '#2C3138',
            grip: '#473325', rope: '#A68E6B', glow: '#FF9E2C', decalBg: '#232830'
        },
        gilded_captain: {
            steel: '#D4DEE8', tip: '#EDF3F8', brass: '#E2B455', iron: '#2E3442',
            grip: '#6B342A', rope: '#DFC79C', glow: '#00E5FF', decalBg: '#1F2A3A'
        }
    };
    const pal = PALETTES[finish] || PALETTES.brass_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.19 * S,
        rGrip: 0.023 * S,
        rFerrule: 0.029 * S,
        bolsterThickX: 0.056 * S,
        bolsterH: 0.074 * S,
        bolsterW: 0.090 * S,
        wingSpanZ: 0.155 * S,
        spikeLen: spikeLength * S,
        rSpikeBase: 0.028 * S,
        rSpikeMid: 0.017 * S,
        rSpikeTip: 0.0065 * S,
        lanyardLen: 0.140 * S,
        hasShackleKey,
        hasRopeLanyard
    });

    const matSteel = makeMat('mat_ms_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matTip = makeMat('mat_ms_tip', 'metal_hardware', {
        color: pal.tip, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_ms_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_ms_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_ms_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matRope = makeMat('mat_ms_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGem = makeMat('mat_ms_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.brass_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ms_steel) matByName.mat_ms_steel.color.set(p.steel);
        if (matByName.mat_ms_tip) matByName.mat_ms_tip.color.set(p.tip);
        if (matByName.mat_ms_brass) matByName.mat_ms_brass.color.set(p.brass);
        if (matByName.mat_ms_iron) matByName.mat_ms_iron.color.set(p.iron);
        if (matByName.mat_ms_grip) matByName.mat_ms_grip.color.set(p.grip);
        if (matByName.mat_ms_rope) matByName.mat_ms_rope.color.set(p.rope);
        if (matByName.mat_ms_gem) {
            matByName.mat_ms_gem.color.set(g);
            setDayEmissive(matByName.mat_ms_gem, g, 0.28);
            setNightEmissive(matByName.mat_ms_gem, g, 1.40);
        }
    });

    // Layer 1: Ergonomic grip centered on [0, 0, 0] + stepped nautical brass ferrules
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'marlinspike_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const upperFerruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rFerrule * 0.92, 0], [L.rFerrule * 1.06, 0.008 * S],
        [L.rFerrule * 1.08, 0.022 * S], [L.rFerrule * 0.96, 0.030 * S], [0, 0.030 * S]
    ], 14), 0.12);
    const upperFerrule = markNamedPart(makeMesh('grip_upper_ferrule', upperFerruleGeo, matBrass));
    upperFerrule.position.set(0, gripRes.topY - 0.012 * S, 0);
    animGroup.add(upperFerrule);
    upperFerruleGeo.dispose();

    const lowerFerruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rFerrule * 0.98, 0], [L.rFerrule * 1.08, 0.010 * S],
        [L.rFerrule * 1.02, 0.024 * S], [L.rFerrule * 0.88, 0.028 * S], [0, 0.028 * S]
    ], 14), 0.12);
    const lowerFerrule = makeMesh('grip_lower_ferrule', lowerFerruleGeo, matBrass);
    lowerFerrule.position.set(0, gripRes.pommelBottomY + 0.010 * S, 0);
    animGroup.add(lowerFerrule);
    lowerFerruleGeo.dispose();

    const pommelCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.028 * S], [L.rFerrule * 0.62, -0.026 * S], [L.rFerrule * 1.12, -0.012 * S],
        [L.rFerrule * 1.16, 0.004 * S], [L.rFerrule * 0.94, 0.014 * S], [0, 0.014 * S]
    ], 14), 0.14);
    const pommelCap = markNamedPart(makeMesh('marlinspike_pommel_cap', pommelCapGeo, matIron));
    pommelCap.position.set(0, gripRes.pommelBottomY + 0.004 * S, 0);
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const smallRivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const riv = makeMesh(`ferrule_rivet_${i}`, smallRivetGeo, matTip);
        riv.position.set(Math.cos(ang) * L.rFerrule * 1.02, gripRes.topY + 0.004 * S, Math.sin(ang) * L.rFerrule * 1.02);
        animGroup.add(riv);
    }

    // Layer 2: Oversized sculpted bolster housing + optional forged shackle-key wing guard
    const bolsterY = gripRes.topY + 0.042 * S;
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterThickX, L.bolsterH, L.bolsterW, 0.012 * S, 2, 2.5), 0.14);
    const bolsterCore = markNamedPart(makeMesh('marlinspike_bolster', bolsterGeo, matIron));
    bolsterCore.position.set(0, bolsterY, 0);
    animGroup.add(bolsterCore);
    bolsterGeo.dispose();

    const collarCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSpikeBase * 1.38, 0], [L.rSpikeBase * 1.44, 0.012 * S],
        [L.rSpikeBase * 1.24, 0.026 * S], [L.rSpikeBase * 1.08, 0.032 * S], [0, 0.032 * S]
    ], 14), 0.12);
    const collarCap = markNamedPart(makeMesh('bolster_top_collar', collarCapGeo, matBrass));
    collarCap.position.set(0, bolsterY + L.bolsterH * 0.44, 0);
    animGroup.add(collarCap);
    collarCapGeo.dispose();

    const pinGeo = makeLatheProfile([
        [0, -L.bolsterThickX * 0.62], [0.009 * S, -L.bolsterThickX * 0.62], [0.011 * S, -L.bolsterThickX * 0.54],
        [0.008 * S, -L.bolsterThickX * 0.48], [0.008 * S, L.bolsterThickX * 0.48],
        [0.011 * S, L.bolsterThickX * 0.54], [0.009 * S, L.bolsterThickX * 0.62], [0, L.bolsterThickX * 0.62]
    ], 10);
    const bolsterPin = makeMesh('bolster_retaining_pin', pinGeo, matBrass);
    bolsterPin.rotation.z = -Math.PI * 0.5;
    bolsterPin.position.set(0, bolsterY - L.bolsterH * 0.26, L.bolsterW * 0.28);
    animGroup.add(bolsterPin);
    pinGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`bolster_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, smallRivetGeo, matBrass);
            riv.position.set(sx * (L.bolsterThickX * 0.49), bolsterY + L.bolsterH * 0.26, sz * (L.bolsterW * 0.34));
            animGroup.add(riv);
        }
    }
    smallRivetGeo.dispose();

    if (L.hasShackleKey) {
        const wingThickX = L.bolsterThickX * 0.68;
        const shackleWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-L.wingSpanZ * 0.42, -0.022 * S],
            [0, -0.028 * S],
            [L.wingSpanZ * 0.56, -0.024 * S],
            [L.wingSpanZ * 0.66, 0.004 * S],
            [L.wingSpanZ * 0.54, 0.028 * S],
            [L.wingSpanZ * 0.14, 0.032 * S],
            [-L.wingSpanZ * 0.22, 0.026 * S],
            [-L.wingSpanZ * 0.52, 0.010 * S]
        ], wingThickX, 0.008 * S, {
            axis: 'x',
            cornerRadius: 0.008 * S,
            bevelSegments: 2,
            holes: [[
                [L.wingSpanZ * 0.22, -0.009 * S],
                [L.wingSpanZ * 0.48, -0.007 * S],
                [L.wingSpanZ * 0.48, 0.009 * S],
                [L.wingSpanZ * 0.22, 0.011 * S]
            ]]
        }), 0.15);
        const shackleWing = markNamedPart(makeMesh('bolster_shackle_key_wing', shackleWingGeo, matBrass));
        shackleWing.position.set(0, bolsterY + 0.002 * S, 0);
        animGroup.add(shackleWing);
        shackleWingGeo.dispose();

        const flukeGeo = bakeConvexEdgeHighlight(makeRoundedBox(wingThickX * 0.84, 0.034 * S, 0.036 * S, 0.009 * S, 2, 2.4), 0.12);
        const flukeGuard = makeMesh('bolster_rope_fluke', flukeGeo, matSteel);
        flukeGuard.position.set(0, bolsterY + 0.012 * S, -L.wingSpanZ * 0.46);
        flukeGuard.rotation.x = 0.28;
        animGroup.add(flukeGuard);
        flukeGeo.dispose();

        const keeperGeo = makeLatheProfile([
            [0, -wingThickX * 0.72], [0.0075 * S, -wingThickX * 0.72], [0.0095 * S, -wingThickX * 0.60],
            [0.0095 * S, wingThickX * 0.60], [0.0075 * S, wingThickX * 0.72], [0, wingThickX * 0.72]
        ], 10);
        const keeperBolt = makeMesh('shackle_key_keeper_bolt', keeperGeo, matTip);
        keeperBolt.rotation.z = -Math.PI * 0.5;
        keeperBolt.position.set(0, bolsterY + 0.002 * S, L.wingSpanZ * 0.55);
        animGroup.add(keeperBolt);
        keeperGeo.dispose();
    }

    // Layer 2B: Compass beacon core under core_pivot + maritime medallion decals on +X and -X bolster faces
    const bezelGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 16);
    const coreBezel = makeMesh('bolster_compass_bezel', bezelGeo, matBrass);
    coreBezel.position.set(0, bolsterY + L.bolsterH * 0.04, L.bolsterW * 0.50);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bolsterY + L.bolsterH * 0.04, L.bolsterW * 0.50], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), 0.14);
    corePivot.add(makeMesh('marlinspike_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const compassDecalMat = makeCanvasDecal('mat_ms_decal_compass', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.decalBg, primaryColor: pal.brass, accentColor: glowHex
        });
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.28, clipCircle: true });
    mountSurfaceDecal('bolster_compass_decal_l', bolsterCore, compassDecalMat, [0.044 * S, 0.044 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const anchorDecalMat = makeCanvasDecal('mat_ms_decal_anchor', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
            bgColor: pal.decalBg, primaryColor: pal.brass, accentColor: pal.tip
        });
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.28, clipCircle: true });
    mountSurfaceDecal('bolster_anchor_decal_r', bolsterCore, anchorDecalMat, [0.044 * S, 0.044 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Layer 3: Tapered forged marlinspike shaft, fuller splines, depth bands, and hardened tip cap
    const spikeBaseY = bolsterY + L.bolsterH * 0.44 + 0.020 * S;
    const shaftLen = L.spikeLen * 0.84;
    const tipLen = L.spikeLen * 0.18;

    const spikeShaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rSpikeBase * 1.06, 0],
        [L.rSpikeBase * 1.02, shaftLen * 0.10],
        [L.rSpikeBase * 0.84, shaftLen * 0.34],
        [L.rSpikeMid * 1.04, shaftLen * 0.64],
        [L.rSpikeMid * 0.72, shaftLen * 0.88],
        [L.rSpikeTip * 1.38, shaftLen],
        [0, shaftLen]
    ], 12), 0.16);
    const spikeShaft = markNamedPart(makeMesh('marlinspike_shaft', spikeShaftGeo, matSteel));
    spikeShaft.position.set(0, spikeBaseY, 0);
    animGroup.add(spikeShaft);
    spikeShaftGeo.dispose();

    const spikeTipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rSpikeTip * 1.44, 0],
        [L.rSpikeTip * 1.18, tipLen * 0.38],
        [L.rSpikeTip * 0.78, tipLen * 0.76],
        [L.rSpikeTip * 0.36, tipLen * 0.94],
        [0, tipLen]
    ], 12), 0.18);
    const spikeTip = markNamedPart(makeMesh('marlinspike_tip_cap', spikeTipGeo, matTip));
    spikeTip.position.set(0, spikeBaseY + shaftLen - 0.008 * S, 0);
    animGroup.add(spikeTip);
    spikeTipGeo.dispose();

    const gaugeCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSpikeBase * 1.16, 0], [L.rSpikeBase * 1.20, 0.009 * S],
        [L.rSpikeBase * 1.10, 0.018 * S], [0, 0.018 * S]
    ], 12), 0.12);
    const gaugeCollar = makeMesh('spike_depth_collar', gaugeCollarGeo, matIron);
    gaugeCollar.position.set(0, spikeBaseY + shaftLen * 0.08, 0);
    animGroup.add(gaugeCollar);
    gaugeCollarGeo.dispose();

    const bandSpec = [
        { name: 'spike_gauge_band_1', yFrac: 0.34, rBand: L.rSpikeBase * 0.87 },
        { name: 'spike_gauge_band_2', yFrac: 0.62, rBand: L.rSpikeMid * 1.07 }
    ];
    for (const b of bandSpec) {
        const bandGeo = new THREE.TorusGeometry(b.rBand, 0.0038 * S, 6, 14);
        const bandMesh = makeMesh(b.name, bandGeo, matBrass);
        bandMesh.rotation.x = Math.PI * 0.5;
        bandMesh.position.set(0, spikeBaseY + shaftLen * b.yFrac, 0);
        animGroup.add(bandMesh);
        bandGeo.dispose();
    }

    for (const sz of [-1, 1]) {
        const fluteGeo = makeTaperedTube([
            [0, spikeBaseY + shaftLen * 0.14, sz * (L.rSpikeBase * 0.88)],
            [0, spikeBaseY + shaftLen * 0.46, sz * (L.rSpikeMid * 1.08)],
            [0, spikeBaseY + shaftLen * 0.78, sz * (L.rSpikeMid * 0.74)]
        ], [0.0068 * S, 0.0052 * S, 0.0032 * S], 10, 8, { profile: 'd_trim', normalHint: [0, 0, sz] });
        const flute = makeMesh(`spike_splice_spline_${sz > 0 ? 'f' : 'b'}`, fluteGeo, matIron);
        animGroup.add(flute);
        fluteGeo.dispose();
    }

    // Layer 5: Pommel D-shackle eye + skinned braided rope lanyard with Turk's-head stopper knot
    if (L.hasRopeLanyard) {
        const shackleY = gripRes.pommelBottomY - 0.022 * S;
        const bailGeo = new THREE.TorusGeometry(0.019 * S, 0.0058 * S, 8, 14);
        const shackleBail = markNamedPart(makeMesh('pommel_shackle_bail', bailGeo, matBrass));
        shackleBail.position.set(0, shackleY, 0);
        animGroup.add(shackleBail);
        bailGeo.dispose();

        const shacklePinGeo = makeLatheProfile([
            [0, -0.026 * S], [0.0055 * S, -0.026 * S], [0.0072 * S, -0.021 * S],
            [0.0072 * S, 0.021 * S], [0.0055 * S, 0.026 * S], [0, 0.026 * S]
        ], 10);
        const shacklePin = makeMesh('pommel_shackle_pin', shacklePinGeo, matSteel);
        shacklePin.rotation.z = -Math.PI * 0.5;
        shacklePin.position.set(0, shackleY + 0.012 * S, 0);
        animGroup.add(shacklePin);
        shacklePinGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, shackleY - 0.012 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('marlinspike_rope_lanyard', [
            [0, 0, 0],
            [0.006 * S, -L.lanyardLen * 0.45, -0.009 * S],
            [0.012 * S, -L.lanyardLen, -0.014 * S]
        ], [0.0085 * S, 0.0095 * S, 0.0080 * S], matRope, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'round', tubularSeg: 12, radialSeg: 8
        });
        for (const b of lanyard.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }

        const knotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.014 * S], [0.012 * S, -0.012 * S], [0.017 * S, 0],
            [0.012 * S, 0.012 * S], [0, 0.014 * S]
        ], 10), 0.08);
        const turksKnot = makeMesh('lanyard_turks_knot', knotGeo, matRope);
        turksKnot.position.set(lanyard.tipLocalPos[0], lanyard.tipLocalPos[1], lanyard.tipLocalPos[2]);
        lanyard.tipBone.add(turksKnot);
        knotGeo.dispose();

        const knotBandGeo = new THREE.TorusGeometry(0.014 * S, 0.0038 * S, 6, 12);
        const knotBand = makeMesh('lanyard_knot_band', knotBandGeo, matBrass);
        knotBand.rotation.x = Math.PI * 0.5;
        knotBand.position.set(lanyard.tipLocalPos[0], lanyard.tipLocalPos[1] + 0.009 * S, lanyard.tipLocalPos[2]);
        lanyard.tipBone.add(knotBand);
        knotBandGeo.dispose();
    }

    const tipWorldY = spikeBaseY + shaftLen - 0.008 * S + tipLen;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipWorldY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_marlinspike_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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