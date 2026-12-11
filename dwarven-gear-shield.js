// Asset: dwarven_gear_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (aegis_shield) | Rig: handheld_showcase | Pivot: grip-center (+Z face)

export const meta = {
    id: 'dwarven_gear_shield',
    name: 'Dwarven Gear Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'rotary_gears', 'energy_core'],
    sceneTags: ['weapon', 'shield', 'dwarf', 'dwarven', 'gear', 'clockwork', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldRadius: { type: 'number', group: 'proportion', default: 0.42, min: 0.34, max: 0.52, step: 0.04 },
        gearTeeth: { type: 'number', group: 'structure', default: 12, min: 8, max: 16, step: 4 },
        hasRimSpikes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Khazad Sun-Gear Aegis', values: { rarity: 'legendary', accentColor: '', shieldRadius: 0.42, gearTeeth: 12, hasRimSpikes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ironbound Buckler', values: { rarity: 'rare', accentColor: '', shieldRadius: 0.34, gearTeeth: 8, hasRimSpikes: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Bastion Clockwork Bulwark', values: { rarity: 'legendary', accentColor: '', shieldRadius: 0.52, gearTeeth: 16, hasRimSpikes: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Forge-Ember Nightguard', values: { rarity: 'epic', accentColor: '#FF6B00', shieldRadius: 0.44, gearTeeth: 12, hasRimSpikes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Aether-Brass Disc', values: { rarity: 'epic', accentColor: '#00E5FF', shieldRadius: 0.38, gearTeeth: 16, hasRimSpikes: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dwarven_runic_warhammer', 'dwarven_forge_paladin', 'clockwork_steam_backpack', 'dwarven_anvil_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeCogPoints,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldRadius = clamp(options.shieldRadius, 0.34, 0.52, 0.42);
    const gearTeeth = clampInt(options.gearTeeth, 8, 16, 12);
    const hasRimSpikes = options.hasRimSpikes !== undefined ? Boolean(options.hasRimSpikes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldRadius, gearTeeth, hasRimSpikes, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { brass: '#9AA6B4', copper: '#6E7A88', iron: '#353C46', steel: '#C2CDD8', leather: '#4C3322', pad: '#385478', glow: '#2F81F7' },
        epic: { brass: '#C89246', copper: '#8E5840', iron: '#2B2E3B', steel: '#B8C4D4', leather: '#462C26', pad: '#6E3254', glow: '#FF6B00' },
        legendary: { brass: '#D4A24C', copper: '#B56B3D', iron: '#3A414A', steel: '#B8C4D0', leather: '#5A3A22', pad: '#8C3238', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rShield = shieldRadius * S;
    const bodyZ = 0.082 * S;
    const L = strictLayout({
        S,
        rShield,
        rRimInner: rShield * 0.67,
        rMainGear: rShield * 0.63,
        rInnerGear: rShield * 0.40,
        rPinion: rShield * 0.145,
        rCoreGem: 0.052 * S,
        rGrip: 0.023 * S,
        gripHalfH: 0.105 * S,
        bodyZ,
        backPlateD: 0.028 * S,
        rimD: 0.044 * S,
        gearMainZ: bodyZ + 0.029 * S,
        gearMainD: 0.016 * S,
        gearInnerZ: bodyZ + 0.050 * S,
        gearInnerD: 0.014 * S,
        coreZ: bodyZ + 0.076 * S,
        rDrum: rShield * 0.24,
        gearTeeth,
        hasRimSpikes: hasRimSpikes ? 1 : 0
    });

    const matBrass = makeMat('mat_shd_brass', 'primary_surface', {
        color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matCopper = makeMat('mat_shd_copper', 'secondary_trim', {
        color: pal.copper, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matIron = makeMat('mat_shd_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.54, hdrMetalness: 0.84, weathering: 'subtle'
    });
    const matSteel = makeMat('mat_shd_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_shd_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matPad = makeMat('mat_shd_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_shd_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shd_brass) matByName.mat_shd_brass.color.set(p.brass);
        if (matByName.mat_shd_copper) matByName.mat_shd_copper.color.set(p.copper);
        if (matByName.mat_shd_iron) matByName.mat_shd_iron.color.set(p.iron);
        if (matByName.mat_shd_steel) matByName.mat_shd_steel.color.set(p.steel);
        if (matByName.mat_shd_leather) matByName.mat_shd_leather.color.set(p.leather);
        if (matByName.mat_shd_pad) matByName.mat_shd_pad.color.set(p.pad);
        if (matByName.mat_shd_gem) {
            matByName.mat_shd_gem.color.set(g);
            setDayEmissive(matByName.mat_shd_gem, g, 0.38);
            setNightEmissive(matByName.mat_shd_gem, g, 1.50);
        }
    });

    const makePolyPts = (sides, radius, rotOffset = 0, reverse = false) => {
        const pts = [];
        for (let i = 0; i < sides; i++) {
            const idx = reverse ? (sides - 1 - i) : i;
            const a = rotOffset + (idx / sides) * Math.PI * 2;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    // Layer 1: Dark Iron Octagonal Backing Chassis
    const octRot = Math.PI / 8;
    const backPts = makePolyPts(8, L.rShield * 0.99, octRot, false);
    const backGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(backPts, L.backPlateD, 0.010 * S, {
        axis: 'z', cornerRadius: 0.036 * S, bevelSegments: 2
    }), 0.12);
    const backPlate = markNamedPart(makeMesh('shield_backplate', backGeo, matIron));
    backPlate.position.set(0, 0, L.bodyZ);
    animGroup.add(backPlate);
    backGeo.dispose();

    // Layer 2: Sculpted Outer Brass Armor Rim with Recessed Clockwork Aperture
    const rimOuterPts = makePolyPts(8, L.rShield * 1.03, octRot, false);
    const rimHolePts = makePolyPts(16, L.rRimInner, 0, true);
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimOuterPts, L.rimD, 0.012 * S, {
        axis: 'z', cornerRadius: 0.038 * S, bevelSegments: 2, holes: [rimHolePts]
    }), 0.15);
    const rimMesh = markNamedPart(makeMesh('shield_armor_rim', rimGeo, matBrass));
    rimMesh.position.set(0, 0, L.bodyZ + 0.031 * S);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    // Inner recessed gear-chamber backing ring (contrasting dark iron collar)
    const chamberPts = makePolyPts(16, L.rRimInner * 0.99, 0, false);
    const chamberHole = makePolyPts(12, L.rRimInner * 0.44, 0, true);
    const chamberGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chamberPts, 0.009 * S, 0.003 * S, {
        axis: 'z', bevelSegments: 2, holes: [chamberHole]
    }), 0.10);
    const chamberMesh = makeMesh('shield_gear_chamber', chamberGeo, matCopper);
    chamberMesh.position.set(0, 0, L.bodyZ + 0.017 * S);
    animGroup.add(chamberMesh);
    chamberGeo.dispose();

    // Central brass drive spindle bridging backplate -> gears -> core bezel
    const spindleGeo = makeLatheProfile([
        [0, -0.005 * S], [0.056 * S, -0.005 * S], [0.052 * S, 0.012 * S],
        [0.036 * S, 0.018 * S], [0.036 * S, 0.068 * S], [0, 0.068 * S]
    ], 16);
    spindleGeo.rotateX(Math.PI * 0.5);
    const spindleMesh = makeMesh('shield_center_spindle', spindleGeo, matIron);
    spindleMesh.position.set(0, 0, L.bodyZ + 0.006 * S);
    animGroup.add(spindleMesh);
    spindleGeo.dispose();

    // 4 Cardinal Heavy Dwarven Rim Clasps + Recessed Forge-Rune Pips
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.092 * S, 0.060 * S, 0.014 * S, 2, 2.4), 0.14);
    const pipGeo = makeRoundedBox(0.030 * S, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.3);
    const cardinalAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
    for (const [idx, ang] of cardinalAngles.entries()) {
        const cx = Math.cos(ang) * (L.rShield * 0.87);
        const cy = Math.sin(ang) * (L.rShield * 0.87);
        const clasp = markNamedPart(makeMesh(`shield_rim_clasp_${idx + 1}`, claspGeo, matIron));
        clasp.position.set(cx, cy, L.bodyZ + 0.036 * S);
        clasp.rotation.z = ang + Math.PI * 0.5;
        animGroup.add(clasp);

        const pip = makeMesh(`shield_rune_pip_${idx + 1}`, pipGeo, matGem, false);
        pip.position.set(Math.cos(ang) * (L.rShield * 0.86), Math.sin(ang) * (L.rShield * 0.86), L.bodyZ + 0.068 * S);
        pip.rotation.z = ang + Math.PI * 0.5;
        animGroup.add(pip);
    }
    claspGeo.dispose();
    pipGeo.dispose();

    // Top Hero Crest Brow Plate (unobstructed +Z face for Dwarven Anvil Heraldry)
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.105 * S, -0.036 * S], [0.105 * S, -0.036 * S],
        [0.088 * S, 0.044 * S], [0, 0.068 * S], [-0.088 * S, 0.044 * S]
    ], 0.034 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
    const crestPlate = markNamedPart(makeMesh('shield_top_crest', crestGeo, matSteel));
    crestPlate.position.set(0, L.rShield * 0.96, L.bodyZ + 0.062 * S);
    animGroup.add(crestPlate);
    crestGeo.dispose();

    const crestDecalMat = makeCanvasDecal('mat_shd_crest_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        // Stylized Dwarven Anvil + Flame Motif
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.18, h * 0.36);
        ctx2d.lineTo(w * 0.82, h * 0.36);
        ctx2d.lineTo(w * 0.72, h * 0.54);
        ctx2d.lineTo(w * 0.62, h * 0.54);
        ctx2d.lineTo(w * 0.68, h * 0.78);
        ctx2d.lineTo(w * 0.32, h * 0.78);
        ctx2d.lineTo(w * 0.38, h * 0.54);
        ctx2d.lineTo(w * 0.28, h * 0.54);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.60, h * 0.30);
        ctx2d.lineTo(w * 0.5, h * 0.34);
        ctx2d.lineTo(w * 0.40, h * 0.30);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.30 });
    mountSurfaceDecal('shield_crest_emblem', crestPlate, crestDecalMat, [0.112 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.004 * S], parent: animGroup
    });

    // Optional Forged Rim Bash-Spikes (Structure Knob)
    if (hasRimSpikes) {
        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.044 * S, -0.022 * S], [0.044 * S, -0.022 * S],
            [0.026 * S, 0.056 * S], [0, 0.088 * S], [-0.026 * S, 0.056 * S]
        ], 0.032 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.16);
        const diagAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
        for (const [idx, ang] of diagAngles.entries()) {
            const spike = markNamedPart(makeMesh(`shield_rim_spike_${idx + 1}`, spikeGeo, matSteel));
            spike.position.set(Math.cos(ang) * (L.rShield * 0.99), Math.sin(ang) * (L.rShield * 0.99), L.bodyZ + 0.031 * S);
            spike.rotation.z = ang - Math.PI * 0.5;
            animGroup.add(spike);
        }
        spikeGeo.dispose();
    }

    // Layer 3: Articulated Clockwork Sun Gear (ring_1_pivot) & Counter-Rotating Escapement (ring_2_pivot)
    const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, 0, L.gearMainZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const mainCogPts = makeCogPoints(gearTeeth, L.rMainGear, L.rMainGear * 0.80, 0.48);
    const mainCogHole = makePolyPts(12, L.rMainGear * 0.52, 0, true);
    const mainCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mainCogPts, L.gearMainD, 0.005 * S, {
        axis: 'z', bevelSegments: 2, holes: [mainCogHole]
    }), 0.14);
    ring1Pivot.add(makeMesh('shield_main_gear', mainCogGeo, matCopper));
    mainCogGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rMainGear * 1.18, 0.026 * S, L.gearMainD * 0.72, 0.005 * S, 2, 2.3);
    for (let i = 0; i < 3; i++) {
        const spk = makeMesh(`main_gear_spoke_${i + 1}`, spokeGeo, matCopper);
        spk.rotation.z = (i / 3) * Math.PI;
        ring1Pivot.add(spk);
    }
    spokeGeo.dispose();

    const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, 0, L.gearInnerZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const innerTeeth = Math.max(6, gearTeeth - 4);
    const innerCogPts = makeCogPoints(innerTeeth, L.rInnerGear, L.rInnerGear * 0.76, 0.46);
    const innerCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(innerCogPts, L.gearInnerD, 0.004 * S, {
        axis: 'z', bevelSegments: 2
    }), 0.16);
    ring2Pivot.add(makeMesh('shield_inner_escapement_gear', innerCogGeo, matSteel));
    innerCogGeo.dispose();

    // 3 Planetary Accent Pinions Meshing Along the Recessed Chamber Rim
    const pinionTeeth = gearTeeth >= 16 ? 8 : 6;
    const pinionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(pinionTeeth, L.rPinion, L.rPinion * 0.72, 0.48), 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }
    ), 0.14);
    const pinCapGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
    const pinionAngles = [Math.PI * 0.18, Math.PI * 0.85, Math.PI * 1.52];
    for (const [idx, ang] of pinionAngles.entries()) {
        const px = Math.cos(ang) * (L.rRimInner * 0.76);
        const py = Math.sin(ang) * (L.rRimInner * 0.76);
        const pinMesh = makeMesh(`shield_planetary_pinion_${idx + 1}`, pinionGeo, matBrass);
        pinMesh.position.set(px, py, L.gearInnerZ + 0.002 * S);
        animGroup.add(pinMesh);

        const pinCap = makeMesh(`shield_pinion_axle_${idx + 1}`, pinCapGeo, matIron);
        pinCap.position.set(px, py, L.gearInnerZ + 0.010 * S);
        animGroup.add(pinCap);
    }
    pinionGeo.dispose();
    pinCapGeo.dispose();

    // Central Bezel & Energy Core (core_pivot)
    const bezelGeo = makeLatheProfile([
        [0, -0.012 * S], [0.082 * S, -0.012 * S], [0.088 * S, 0.004 * S],
        [0.072 * S, 0.018 * S], [0.048 * S, 0.014 * S], [0, 0.004 * S]
    ], 16);
    bezelGeo.rotateX(Math.PI * 0.5);
    const bezelMesh = markNamedPart(makeMesh('shield_core_bezel', bezelGeo, matBrass));
    bezelMesh.position.set(0, 0, L.bodyZ + 0.062 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.046 * S, 0.036 * S, 0.005 * S, 2, 2.4), 0.12);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const prong = makeMesh(`shield_bezel_prong_${i + 1}`, prongGeo, matIron);
        prong.position.set(Math.cos(ang) * 0.056 * S, Math.sin(ang) * 0.056 * S, L.coreZ - 0.004 * S);
        prong.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(prong);
    }
    prongGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCoreGem, 0)), 0.14);
    gemGeo.scale(1.0, 1.0, 0.68);
    corePivot.add(makeMesh('shield_forge_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // Front Chunky Rim Rivets
    const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rx = Math.cos(ang) * (L.rShield * 0.85);
        const ry = Math.sin(ang) * (L.rShield * 0.85);
        const rivF = makeMesh(`shield_front_rivet_${i + 1}`, rivetGeo, matSteel);
        rivF.position.set(rx, ry, L.bodyZ + 0.055 * S);
        animGroup.add(rivF);
    }

    // Layer 4: Ergonomic Rear Grip (Centered at [0, 0, 0]), Forearm Cushion, Leather Straps & Back Winding Drum
    const gripCoreGeo = makeLatheProfile([
        [0, -L.gripHalfH], [L.rGrip * 1.15, -L.gripHalfH], [L.rGrip * 1.15, -L.gripHalfH + 0.018 * S],
        [L.rGrip * 0.96, -L.gripHalfH + 0.026 * S], [L.rGrip * 1.06, 0],
        [L.rGrip * 0.96, L.gripHalfH - 0.026 * S], [L.rGrip * 1.15, L.gripHalfH - 0.018 * S],
        [L.rGrip * 1.15, L.gripHalfH], [0, L.gripHalfH]
    ], 14);
    const gripMesh = markNamedPart(makeMesh('shield_grip_handle', gripCoreGeo, matLeather));
    animGroup.add(gripMesh);
    gripCoreGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.02, -L.gripHalfH + 0.024 * S, L.gripHalfH - 0.024 * S, {
        turns: 5, width: 0.018 * S, thickness: 0.005 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('shield_grip_wrap', wrapGeo, matBrass));
    wrapGeo.dispose();

    // Forged Iron Grip Brackets bridging [0, ±gripHalfH, 0] solidly into backplate
    for (const sy of [-1, 1]) {
        const yEnd = sy * (L.gripHalfH - 0.006 * S);
        makeStrutBetween(
            `shield_grip_bracket_${sy > 0 ? 'top' : 'bot'}`,
            [0, yEnd, 0],
            [0, sy * (L.gripHalfH + 0.032 * S), L.bodyZ + 0.006 * S],
            [0.016 * S, 0.018 * S],
            matIron,
            { embed: 0.010 * S, radialSeg: 10, parent: animGroup }
        );
        const cap = makeMesh(`shield_grip_cap_${sy > 0 ? 'top' : 'bot'}`, rivetGeo, matBrass);
        cap.position.set(0, sy * (L.gripHalfH + 0.002 * S), 0);
        animGroup.add(cap);
    }

    // Rear Radial Reinforcement Cross-Ribs (back_34 structural polish)
    const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShield * 1.56, 0.038 * S, 0.016 * S, 0.005 * S, 2, 2.3), 0.10);
    for (const [idx, ang] of [Math.PI * 0.25, -Math.PI * 0.25].entries()) {
        const rib = makeMesh(`shield_rear_rib_${idx + 1}`, rearRibGeo, matBrass);
        rib.position.set(0, 0, L.bodyZ - 0.018 * S);
        rib.rotation.z = ang;
        animGroup.add(rib);
    }
    rearRibGeo.dispose();

    // Rear Clockwork Winding Drum + Circular Pressure Dial Decal (centered at x = +0.16*S, clear of grip)
    const drumX = L.rShield * 0.42;
    const drumGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rDrum * 0.92, -0.022 * S], [L.rDrum, -0.014 * S],
        [L.rDrum, 0.010 * S], [L.rDrum * 0.86, 0.018 * S], [0, 0.018 * S]
    ], 16);
    drumGeo.rotateX(Math.PI * 0.5);
    const drumMesh = markNamedPart(makeMesh('shield_rear_winding_drum', drumGeo, matCopper));
    drumMesh.position.set(drumX, 0, L.bodyZ - 0.020 * S);
    animGroup.add(drumMesh);
    drumGeo.dispose();

    const dialMat = makeCanvasDecal('mat_shd_rear_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B2F36';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx2d.strokeStyle = i % 3 === 0 ? glowHex : '#D8DEE6';
            ctx2d.lineWidth = i % 3 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.42, h * 0.5 + Math.sin(a) * h * 0.42);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.32);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.20 });
    const dialDiam = L.rDrum * 1.56;
    mountSurfaceDecal('shield_rear_pressure_dial', drumMesh, dialMat, [dialDiam, dialDiam], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear Quilted Forearm Cushion + Twin Curved Leather Arm Straps & Brass Buckles (-X side)
    const padX = -L.rShield * 0.40;
    const padGeo = makeRoundedBox(0.115 * S, 0.235 * S, 0.032 * S, 0.014 * S, 2, 2.5);
    const padMesh = markNamedPart(makeMesh('shield_forearm_pad', padGeo, matPad));
    padMesh.position.set(padX, 0, L.bodyZ - 0.022 * S);
    animGroup.add(padMesh);
    padGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.014 * S, 0.005 * S, 2, 2.4), 0.12);
    for (const [idx, sy] of [-1, 1].entries()) {
        const strapY = sy * 0.068 * S;
        const strapGeo = makeTaperedTube([
            [padX - 0.056 * S, strapY, L.bodyZ - 0.008 * S],
            [padX - 0.064 * S, strapY, L.bodyZ - 0.072 * S],
            [padX, strapY, L.bodyZ - 0.112 * S],
            [padX + 0.064 * S, strapY, L.bodyZ - 0.072 * S],
            [padX + 0.056 * S, strapY, L.bodyZ - 0.008 * S]
        ], 0.016 * S, 16, 8, { profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0] });
        animGroup.add(markNamedPart(makeMesh(`shield_arm_strap_${idx + 1}`, strapGeo, matLeather)));
        strapGeo.dispose();

        const buckle = makeMesh(`shield_strap_buckle_${idx + 1}`, buckleGeo, matBrass);
        buckle.position.set(padX, strapY, L.bodyZ - 0.116 * S);
        animGroup.add(buckle);
    }
    buckleGeo.dispose();

    // Rear Rim Anchor Rivets
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rivB = makeMesh(`shield_back_rivet_${i + 1}`, rivetGeo, matBrass);
        rivB.position.set(Math.cos(ang) * (L.rShield * 0.78), Math.sin(ang) * (L.rShield * 0.78), L.bodyZ - 0.022 * S);
        animGroup.add(rivB);
    }
    rivetGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, 0, L.coreZ + L.rCoreGem + 0.018 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}