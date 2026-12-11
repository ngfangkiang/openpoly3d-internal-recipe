// Asset: war_horn_brass | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted brass war horn with flared hollow bell, wrapped leather grip, bronze bands, heraldic crest & skinned tassel.

export const meta = {
    id: 'war_horn_brass',
    name: 'Brass War Horn',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'sound_call', 'energy_core'],
    sceneTags: ['horn', 'war_horn', 'brass', 'viking', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'royal_brass', options: ['royal_brass', 'nordic_bronze', 'imperial_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hornLength: { type: 'number', group: 'proportion', default: 0.72, min: 0.56, max: 0.90, step: 0.06 },
        bellFlare: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.24, step: 0.08 },
        ornamentStyle: { type: 'select', group: 'structure', default: 'royal_crested', options: ['scout_plain', 'strapped_banner', 'royal_crested'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Brass Horn', values: { finish: 'royal_brass', accentColor: '', hornLength: 0.72, bellFlare: 1.0, ornamentStyle: 'royal_crested', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Signal Horn', values: { finish: 'nordic_bronze', accentColor: '', hornLength: 0.56, bellFlare: 0.80, ornamentStyle: 'scout_plain', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Imperial War Horn', values: { finish: 'imperial_gold', accentColor: '', hornLength: 0.90, bellFlare: 1.24, ornamentStyle: 'royal_crested', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runic Call Horn', values: { finish: 'royal_brass', accentColor: '#FF9E2C', hornLength: 0.78, bellFlare: 1.08, ornamentStyle: 'strapped_banner', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Flared Raid Horn', values: { finish: 'nordic_bronze', accentColor: '#00E5FF', hornLength: 0.66, bellFlare: 1.16, ornamentStyle: 'strapped_banner', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['viking_round_shield', 'nordic_battle_axe', 'stylized_treasure_chest', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeTaperedTube, makeLatheProfile,
        makeRoundedBox, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['royal_brass', 'nordic_bronze', 'imperial_gold'], 'royal_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hornLength = clamp(options.hornLength, 0.56, 0.90, 0.72);
    const bellFlare = clamp(options.bellFlare, 0.80, 1.24, 1.0);
    const ornamentStyle = pick(options.ornamentStyle, ['scout_plain', 'strapped_banner', 'royal_crested'], 'royal_crested');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ finish, accentColor, hornLength, bellFlare, ornamentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'imperial_gold' ? 'legendary' : finish === 'royal_brass' ? 'epic' : 'rare'
    });

    const PALETTES = {
        royal_brass: { brass: '#D4A24C', bronze: '#7D5A2C', core: '#2E2A26', leather: '#5A3A22', cloth: '#C93B4B', glow: '#FF9E2C' },
        nordic_bronze: { brass: '#B68642', bronze: '#564434', core: '#262A30', leather: '#47301E', cloth: '#2F6FD6', glow: '#00E5FF' },
        imperial_gold: { brass: '#E6B84F', bronze: '#8C6228', core: '#322922', leather: '#6A3820', cloth: '#A62838', glow: '#FFB84D' }
    };
    const pal = PALETTES[finish] || PALETTES.royal_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasStrap = ornamentStyle === 'strapped_banner' || ornamentStyle === 'royal_crested';
    const hasCrest = ornamentStyle === 'royal_crested';

    const L = strictLayout({
        S,
        hornLen: hornLength * S,
        bellFlare,
        rMouth: 0.017 * S,
        rGrip: 0.031 * S,
        rBell: 0.132 * S * bellFlare,
        bellLen: 0.155 * S * (0.85 + 0.15 * bellFlare),
        gripLen: 0.175 * S,
        rRivet: 0.0085 * S,
        tGrip: 0.30,
        tBellJoin: 0.84,
        hasStrap: hasStrap ? 1 : 0,
        hasCrest: hasCrest ? 1 : 0
    });

    const matBrass = makeMat('mat_horn_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matBronze = makeMat('mat_horn_bronze', 'secondary_trim', {
        color: pal.bronze, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
        weathering: roleProfile.weatheringPreset
    });
    const matCore = makeMat('mat_horn_core', 'metal_hardware', {
        color: pal.core, roughness: 0.52, metalness: 0.42, hdrMetalness: 0.72
    });
    const matLeather = makeMat('mat_horn_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matCloth = makeMat('mat_horn_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_horn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.royal_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_horn_brass) matByName.mat_horn_brass.color.set(p.brass);
        if (matByName.mat_horn_bronze) matByName.mat_horn_bronze.color.set(p.bronze);
        if (matByName.mat_horn_leather) matByName.mat_horn_leather.color.set(p.leather);
        if (matByName.mat_horn_cloth) matByName.mat_horn_cloth.color.set(p.cloth);
        if (matByName.mat_horn_gem) {
            matByName.mat_horn_gem.color.set(g);
            setDayEmissive(matByName.mat_horn_gem, g, 0.32);
            setNightEmissive(matByName.mat_horn_gem, g, 1.48);
        }
    });

    const cp0 = [0, -0.32 * L.hornLen, -0.18 * L.hornLen];
    const cp1 = [0, -0.02 * L.hornLen, -0.04 * L.hornLen];
    const cp2 = [0, 0.36 * L.hornLen, 0.02 * L.hornLen];
    const cp3 = [0, 0.44 * L.hornLen, 0.44 * L.hornLen];

    const evalRaw = (t) => {
        const u = 1 - t;
        const b0 = u * u * u;
        const b1 = 3 * u * u * t;
        const b2 = 3 * u * t * t;
        const b3 = t * t * t;
        return [
            0,
            b0 * cp0[1] + b1 * cp1[1] + b2 * cp2[1] + b3 * cp3[1],
            b0 * cp0[2] + b1 * cp1[2] + b2 * cp2[2] + b3 * cp3[2]
        ];
    };
    const gripOrigin = evalRaw(L.tGrip);

    const evalCurve = (t) => {
        const p = evalRaw(t);
        return [0, p[1] - gripOrigin[1], p[2] - gripOrigin[2]];
    };

    const evalTangent = (t) => {
        const u = 1 - t;
        const dy = 3 * u * u * (cp1[1] - cp0[1]) + 6 * u * t * (cp2[1] - cp1[1]) + 3 * t * t * (cp3[1] - cp2[1]);
        const dz = 3 * u * u * (cp1[2] - cp0[2]) + 6 * u * t * (cp2[2] - cp1[2]) + 3 * t * t * (cp3[2] - cp2[2]);
        const len = Math.hypot(dy, dz) || 1;
        return [0, dy / len, dz / len];
    };

    const evalPitchX = (t) => {
        const tan = evalTangent(t);
        return Math.atan2(tan[2], tan[1]);
    };

    const evalRadius = (t) => {
        const base = 0.017 + 0.032 * t + 0.036 * t * t + 0.046 * Math.pow(t, 4.0) * L.bellFlare;
        return base * S;
    };

    // Primary Curved Brass Horn Body
    const tubePts = [];
    const tubeRadii = [];
    const tubeSteps = 18;
    for (let i = 0; i <= tubeSteps; i++) {
        const t = 0.02 + (L.tBellJoin + 0.05 - 0.02) * (i / tubeSteps);
        tubePts.push(evalCurve(t));
        tubeRadii.push(evalRadius(t));
    }
    const bodyGeo = makeTaperedTube(tubePts, tubeRadii, lodSeg(22, 14), lodSeg(16, 10), {
        profile: 'round', capEnds: true
    });
    const bodyMesh = markNamedPart(makeMesh('horn_main_body', bodyGeo, matBrass));
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    // Sculpted Mouthpiece Assembly (at t = 0)
    const mouthPos = evalCurve(0.0);
    const mouthPitch = evalPitchX(0.0);
    const mouthGroup = markNamedPart(makeGroup('horn_mouthpiece_group'));
    mouthGroup.position.set(mouthPos[0], mouthPos[1], mouthPos[2]);
    mouthGroup.rotation.x = mouthPitch;
    animGroup.add(mouthGroup);

    const rM = L.rMouth;
    const mouthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.056 * S],
        [rM * 1.48, -0.056 * S],
        [rM * 1.68, -0.044 * S],
        [rM * 1.42, -0.032 * S],
        [rM * 0.78, -0.018 * S],
        [rM * 0.92, 0.008 * S],
        [rM * 1.18, 0.028 * S],
        [0, 0.028 * S]
    ], lodSeg(16, 10)), 0.12);
    mouthGroup.add(makeMesh('horn_mouthpiece', mouthGeo, matBrass));
    mouthGeo.dispose();

    const mouthBoreGeo = makeLatheProfile([
        [0, -0.058 * S],
        [rM * 0.86, -0.058 * S],
        [rM * 0.56, -0.044 * S],
        [0, -0.044 * S]
    ], lodSeg(12, 8));
    mouthGroup.add(makeMesh('horn_mouthpiece_bore', mouthBoreGeo, matCore));
    mouthBoreGeo.dispose();

    const mouthFerruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.012 * S],
        [rM * 1.38, 0.012 * S],
        [rM * 1.48, 0.024 * S],
        [rM * 1.38, 0.038 * S],
        [0, 0.038 * S]
    ], lodSeg(14, 10)), 0.10);
    mouthGroup.add(makeMesh('horn_mouthpiece_ferrule', mouthFerruleGeo, matBronze));
    mouthFerruleGeo.dispose();

    // Grand Flared Hollow Brass Bell Assembly (at t = tBellJoin)
    const bellJoinPos = evalCurve(L.tBellJoin);
    const bellPitch = evalPitchX(0.94);
    const bellGroup = markNamedPart(makeGroup('horn_bell_group'));
    bellGroup.position.set(bellJoinPos[0], bellJoinPos[1], bellJoinPos[2]);
    bellGroup.rotation.x = bellPitch;
    animGroup.add(bellGroup);

    const rBellBase = evalRadius(L.tBellJoin) * 0.96;
    const rBellRim = L.rBell;
    const bellH = L.bellLen;
    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S],
        [rBellBase, -0.024 * S],
        [rBellBase * 1.06, bellH * 0.16],
        [rBellBase * 1.24, bellH * 0.44],
        [rBellRim * 0.82, bellH * 0.74],
        [rBellRim * 0.98, bellH * 0.92],
        [rBellRim + 0.010 * S, bellH * 0.98],
        [rBellRim * 0.97, bellH * 1.03],
        [rBellRim * 0.88, bellH * 0.97],
        [rBellRim * 0.70, bellH * 0.75],
        [rBellBase * 0.72, bellH * 0.34],
        [0, bellH * 0.22]
    ], lodSeg(20, 12)), 0.14);
    bellGroup.add(makeMesh('horn_bell_flare', bellGeo, matBrass));
    bellGeo.dispose();

    const throatCoreGeo = makeLatheProfile([
        [0, bellH * 0.20],
        [rBellBase * 0.70, bellH * 0.20],
        [rBellBase * 0.74, bellH * 0.40],
        [0, bellH * 0.32]
    ], lodSeg(14, 8));
    bellGroup.add(makeMesh('horn_bell_throat_core', throatCoreGeo, matCore));
    throatCoreGeo.dispose();

    const bellRimCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, bellH * 0.76],
        [rBellRim * 0.88, bellH * 0.76],
        [rBellRim * 0.96, bellH * 0.83],
        [rBellRim * 0.92, bellH * 0.89],
        [rBellRim * 0.76, bellH * 0.89],
        [0, bellH * 0.76]
    ], lodSeg(20, 12)), 0.12);
    bellGroup.add(makeMesh('horn_bell_rim_collar', bellRimCollarGeo, matBronze));
    bellRimCollarGeo.dispose();

    // Ergonomic Wrapped Leather Grip centered strictly at [0, 0, 0]
    const gripPitch = evalPitchX(L.tGrip);
    const gripGroup = markNamedPart(makeGroup('horn_grip_group'));
    gripGroup.position.set(0, 0, 0);
    gripGroup.rotation.x = gripPitch;
    animGroup.add(gripGroup);

    const halfG = L.gripLen * 0.5;
    const rG = L.rGrip;
    const gripSleeveGeo = makeLatheProfile([
        [0, -halfG],
        [rG * 1.04, -halfG],
        [rG * 1.14, -halfG * 0.45],
        [rG * 1.18, 0],
        [rG * 1.16, halfG * 0.45],
        [rG * 1.08, halfG],
        [0, halfG]
    ], lodSeg(14, 10));
    gripGroup.add(makeMesh('horn_grip_sleeve', gripSleeveGeo, matLeather));
    gripSleeveGeo.dispose();

    const spiralGeo = wrapRibbonOnSurface(
        (y) => rG * (1.14 + 0.04 * (1 - Math.abs(y / (halfG || 1)))),
        -halfG * 0.88,
        halfG * 0.88,
        { turns: 5.5, samples: 44, thickness: 0.0055 * S, width: 0.015 * S, embed: 0.002 * S, profile: 'strap' }
    );
    gripGroup.add(makeMesh('horn_grip_spiral', spiralGeo, matLeather));
    spiralGeo.dispose();

    for (const [tag, yPos, rScale] of [['bot', -halfG - 0.010 * S, 1.18], ['top', halfG + 0.010 * S, 1.24]]) {
        const ferGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.016 * S],
            [rG * rScale, -0.016 * S],
            [rG * (rScale + 0.14), 0],
            [rG * rScale, 0.016 * S],
            [0, 0.016 * S]
        ], lodSeg(14, 10)), 0.12);
        const ferMesh = makeMesh(`horn_grip_ferrule_${tag}`, ferGeo, matBronze);
        ferMesh.position.set(0, yPos, 0);
        gripGroup.add(ferMesh);
        ferGeo.dispose();
    }

    // Ornate Bronze Reinforcement Bands + Chunky Domed Rivets
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const bandSpecs = [
        { id: 'band_1', t: 0.50, w: 0.036 * S, rivetCount: 4 },
        { id: 'band_2', t: 0.67, w: 0.046 * S, rivetCount: 6 },
        { id: 'band_3', t: 0.83, w: 0.052 * S, rivetCount: 6 }
    ];

    let midBandGroup = null;
    let rMidBandOuter = 0.06 * S;

    for (const spec of bandSpecs) {
        const bPos = evalCurve(spec.t);
        const bPitch = evalPitchX(spec.t);
        const rInner = evalRadius(spec.t);
        const rOuter = rInner + 0.011 * S;
        const hw = spec.w * 0.5;

        const bGrp = markNamedPart(makeGroup(`horn_${spec.id}_group`));
        bGrp.position.set(bPos[0], bPos[1], bPos[2]);
        bGrp.rotation.x = bPitch;
        animGroup.add(bGrp);

        if (spec.id === 'band_2') {
            midBandGroup = bGrp;
            rMidBandOuter = rOuter;
        }

        const bGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -hw],
            [rOuter * 0.96, -hw],
            [rOuter * 1.08, -hw * 0.62],
            [rOuter * 1.02, 0],
            [rOuter * 1.08, hw * 0.62],
            [rOuter * 0.96, hw],
            [0, hw]
        ], lodSeg(16, 10)), 0.14);
        bGrp.add(makeMesh(`horn_${spec.id}`, bGeo, matBronze));
        bGeo.dispose();

        for (let i = 0; i < spec.rivetCount; i++) {
            const ang = (i / spec.rivetCount) * Math.PI * 2 + Math.PI / spec.rivetCount;
            const riv = makeMesh(`horn_${spec.id}_rivet_${i}`, rivetGeo, matBrass);
            riv.position.set(Math.cos(ang) * (rOuter * 1.01), 0, Math.sin(ang) * (rOuter * 1.01));
            bGrp.add(riv);
        }
    }

    // Heraldic Medallion Plate + 256px Circular Brass Crest Decal (+X flank of mid-band)
    const medPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.062 * S, 0.062 * S, 0.008 * S, 2, 2.5));
    const medPlate = markNamedPart(makeMesh('horn_medallion_plate', medPlateGeo, matBronze));
    medPlate.position.set(rMidBandOuter + 0.003 * S, 0, 0);
    midBandGroup.add(medPlate);
    medPlateGeo.dispose();

    const crestMat = makeCanvasDecal('mat_horn_crest_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.28, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.14, cy + Math.sin(a) * w * 0.14);
            ctx2d.lineTo(cx + Math.cos(a + 0.22) * w * 0.24, cy + Math.sin(a + 0.22) * w * 0.24);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.36, cy + Math.sin(a) * w * 0.36);
            ctx2d.lineTo(cx + Math.cos(a - 0.22) * w * 0.24, cy + Math.sin(a - 0.22) * w * 0.24);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });
    mountSurfaceDecal('horn_crest_decal', medPlate, crestMat, [0.048 * S, 0.048 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: midBandGroup
    });

    // Acoustic Resonance Core Pivot & Faceted Rune Gem (-X flank of mid-band)
    const midWorldPos = evalCurve(0.67);
    const corePos = [-(rMidBandOuter + 0.012 * S), midWorldPos[1], midWorldPos[2]];
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.056 * S, 0.056 * S, 0.010 * S, 2, 2.5));
    const gemBezel = markNamedPart(makeMesh('horn_gem_bezel', bezelGeo, matBronze));
    gemBezel.position.set(-(rMidBandOuter + 0.002 * S), 0, 0);
    midBandGroup.add(gemBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, corePos, {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    corePivot.add(makeMesh('horn_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // Sculpted Dorsal Spine Crest (structure knob: royal_crested)
    if (hasCrest) {
        const crestPts = [];
        const crestRadii = [];
        for (let i = 0; i <= 10; i++) {
            const u = i / 10;
            const t = 0.44 + 0.41 * u;
            const p = evalCurve(t);
            const tan = evalTangent(t);
            const r = evalRadius(t);
            const lift = r + (0.010 + 0.012 * Math.sin(u * Math.PI)) * S;
            crestPts.push([0, p[1] + tan[2] * lift, p[2] - tan[1] * lift]);
            crestRadii.push((0.010 + 0.007 * Math.sin(u * Math.PI)) * S);
        }
        const crestGeo = makeTaperedTube(crestPts, crestRadii, 12, 8, {
            profile: 'd_trim', aspect: 1.4, capEnds: true
        });
        animGroup.add(markNamedPart(makeMesh('horn_dorsal_crest', crestGeo, matBronze)));
        crestGeo.dispose();

        for (const [idx, tStud] of [0.50, 0.60, 0.70, 0.80].entries()) {
            const p = evalCurve(tStud);
            const tan = evalTangent(tStud);
            const lift = evalRadius(tStud) + 0.022 * S;
            const stud = makeMesh(`horn_crest_stud_${idx}`, rivetGeo, matBrass);
            stud.position.set(0, p[1] + tan[2] * lift, p[2] - tan[1] * lift);
            animGroup.add(stud);
        }
    }

    // Carry Sling Strap & Skinned War Tassel (structure knob: strapped_banner | royal_crested)
    if (hasStrap) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.032 * S, 0.028 * S, 0.006 * S, 2, 2.4));

        const anchorForBelly = (t, extra = 0.004 * S) => {
            const p = evalCurve(t);
            const tan = evalTangent(t);
            const r = evalRadius(t) + extra;
            return [0, p[1] - tan[2] * r, p[2] + tan[1] * r];
        };

        const lugBotPos = anchorForBelly(0.16, 0.002 * S);
        const lugTopPos = anchorForBelly(0.75, 0.004 * S);

        const lugBot = makeMesh('horn_strap_lug_bot', lugGeo, matBronze);
        lugBot.position.set(lugBotPos[0], lugBotPos[1], lugBotPos[2]);
        animGroup.add(lugBot);

        const lugTop = makeMesh('horn_strap_lug_top', lugGeo, matBronze);
        lugTop.position.set(lugTopPos[0], lugTopPos[1], lugTopPos[2]);
        animGroup.add(lugTop);
        lugGeo.dispose();

        const ringBot = makeMesh('horn_strap_ring_bot', ringGeo, matBrass);
        ringBot.position.set(lugBotPos[0], lugBotPos[1] - 0.012 * S, lugBotPos[2] + 0.012 * S);
        ringBot.rotation.y = Math.PI * 0.5;
        animGroup.add(ringBot);

        const ringTop = makeMesh('horn_strap_ring_top', ringGeo, matBrass);
        ringTop.position.set(lugTopPos[0], lugTopPos[1] - 0.014 * S, lugTopPos[2] + 0.010 * S);
        ringTop.rotation.y = Math.PI * 0.5;
        animGroup.add(ringTop);

        const strapMidX = 0.048 * S;
        const strapPts = [
            [0, ringBot.position.y, ringBot.position.z],
            [strapMidX * 0.72, (ringBot.position.y + ringTop.position.y) * 0.38 - 0.04 * S, (ringBot.position.z + ringTop.position.z) * 0.45 + 0.06 * S],
            [strapMidX, (ringBot.position.y + ringTop.position.y) * 0.62 - 0.02 * S, (ringBot.position.z + ringTop.position.z) * 0.68 + 0.07 * S],
            [0, ringTop.position.y, ringTop.position.z]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.012 * S, 14, 8, {
            profile: 'strap', aspect: 0.34, capEnds: true
        });
        animGroup.add(markNamedPart(makeMesh('horn_carry_strap', strapGeo, matLeather)));
        strapGeo.dispose();

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.028 * S, 0.024 * S, 0.005 * S, 2, 2.4));
        const buckle = makeMesh('horn_strap_buckle', buckleGeo, matBrass);
        buckle.position.set(strapMidX * 0.96, (ringBot.position.y + ringTop.position.y) * 0.55 - 0.028 * S, (ringBot.position.z + ringTop.position.z) * 0.60 + 0.068 * S);
        animGroup.add(buckle);
        buckleGeo.dispose();

        // Skinned War Tassel hanging from upper bell ring
        const tasselCapGeo = makeLatheProfile([
            [0, 0.008 * S],
            [0.015 * S, 0.004 * S],
            [0.018 * S, -0.014 * S],
            [0, -0.014 * S]
        ], lodSeg(12, 8));
        const tasselAnchor = [0, ringTop.position.y - 0.016 * S, ringTop.position.z];
        const tasselCap = makeMesh('horn_tassel_cap', tasselCapGeo, matBrass);
        tasselCap.position.set(tasselAnchor[0], tasselAnchor[1], tasselAnchor[2]);
        animGroup.add(tasselCap);
        tasselCapGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [tasselAnchor[0], tasselAnchor[1] - 0.008 * S, tasselAnchor[2]], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('horn_war_tassel', [
            [0, 0, 0],
            [0.006 * S, -0.068 * S, 0.010 * S],
            [0.012 * S, -0.148 * S, 0.016 * S]
        ], [0.014 * S, 0.022 * S, 0.007 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }

        ringGeo.dispose();
    }

    rivetGeo.dispose();

    // Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    const bellMouthWorld = [
        bellJoinPos[0],
        bellJoinPos[1] + Math.cos(bellPitch) * bellH,
        bellJoinPos[2] + Math.sin(bellPitch) * bellH
    ];
    addSocket('tip_fx', animGroup, bellMouthWorld, [bellPitch - Math.PI * 0.5, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_war_horn', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}