// Asset: tribal_bone_horn | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted curved bovid war horn with spiral leather grip, riveted bronze collars, hollow bell throat, spirit totem core, and skinned fetish tassel.

export const meta = {
    id: 'tribal_bone_horn',
    name: 'Tribal Bone Horn',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'war_horn_signal', 'energy_core'],
    sceneTags: ['horn', 'tribal', 'bone', 'war_horn', 'shaman', 'totem', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hornLength: { type: 'number', group: 'proportion', default: 0.72, min: 0.54, max: 0.92, step: 0.06 },
        bellFlare: { type: 'number', group: 'proportion', default: 0.145, min: 0.105, max: 0.195, step: 0.015 },
        hasTribalFetish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warchief Bone Horn', values: { rarity: 'legendary', accentColor: '', hornLength: 0.72, bellFlare: 0.145, hasTribalFetish: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Signal Horn', values: { rarity: 'rare', accentColor: '', hornLength: 0.54, bellFlare: 0.105, hasTribalFetish: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Mammoth War Horn', values: { rarity: 'legendary', accentColor: '', hornLength: 0.92, bellFlare: 0.195, hasTribalFetish: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Spirit Shaman Horn', values: { rarity: 'epic', accentColor: '#00E5FF', hornLength: 0.78, bellFlare: 0.155, hasTribalFetish: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hunter Call Horn', values: { rarity: 'epic', accentColor: '#FF9E2C', hornLength: 0.64, bellFlare: 0.175, hasTribalFetish: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tribal_shaman_staff', 'bone_totem_shield', 'tribal_war_drum', 'shaman_feather_headdress'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeTaperedTube, makeLatheProfile,
        makeRoundedBox, makeFaceted, makeFeatherGeo, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hornLength = clamp(options.hornLength, 0.54, 0.92, 0.72);
    const bellFlare = clamp(options.bellFlare, 0.105, 0.195, 0.145);
    const hasTribalFetish = options.hasTribalFetish !== undefined ? Boolean(options.hasTribalFetish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, hornLength, bellFlare, hasTribalFetish, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { bone: '#E6DCC6', bronze: '#8E959E', iron: '#3A414A', leather: '#6B4226', feather: '#C96A2B', throat: '#201A17', glow: '#26C6DA' },
        epic: { bone: '#D8CCB6', bronze: '#A8864C', iron: '#2E323A', leather: '#4B2E22', feather: '#B8323A', throat: '#1B1615', glow: '#FF5A36' },
        legendary: { bone: '#EFE3CA', bronze: '#D4A24C', iron: '#363C44', leather: '#5A341E', feather: '#C93B4B', throat: '#1E1815', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hornLen: hornLength * S,
        rBell: bellFlare * S,
        rGrip: 0.029 * S,
        rMouth: 0.017 * S,
        uGrip: 0.24,
        gripHalfH: 0.098 * S,
        rRivet: 0.0105 * S,
        rGem: 0.030 * S
    });

    const evalHornPoint = (u) => {
        const du = u - L.uGrip;
        const y = L.hornLen * (du * 0.92 - 0.14 * du * du);
        const z = L.hornLen * (0.58 * du * du + 0.12 * du * du * du);
        return [0, y, z];
    };

    const evalHornPitchX = (u) => {
        const du = u - L.uGrip;
        const dy = L.hornLen * (0.92 - 0.28 * du);
        const dz = L.hornLen * (1.16 * du + 0.36 * du * du);
        return Math.atan2(dz, dy);
    };

    const evalHornRadius = (u) => {
        if (u <= L.uGrip) {
            const t = Math.max(0, u / L.uGrip);
            return L.rMouth + (L.rGrip - L.rMouth) * Math.pow(t, 0.85);
        }
        const t = Math.min(1, (u - L.uGrip) / (1 - L.uGrip));
        return L.rGrip + (L.rBell - L.rGrip) * (0.28 * t + 0.72 * Math.pow(t, 2.15));
    };

    const evalHornSurface = (u, angRad, extraOffset = 0) => {
        const p = evalHornPoint(u);
        const pitch = evalHornPitchX(u);
        const r = evalHornRadius(u) + extraOffset;
        const lx = Math.sin(angRad) * r;
        const lz = Math.cos(angRad) * r;
        const wy = p[1] - lz * Math.sin(pitch);
        const wz = p[2] + lz * Math.cos(pitch);
        return [p[0] + lx, wy, wz];
    };

    const matBone = makeMat('mat_horn_bone', 'primary_surface', {
        color: pal.bone, roughness: 0.50, metalness: 0.02,
        microKind: 'horn_bone', aoMode: 'warm', weathering: 'subtle'
    });
    const matBronze = makeMat('mat_horn_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_horn_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matLeather = makeMat('mat_horn_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matFeather = makeMat('mat_horn_feather', 'cloth_accent', {
        color: pal.feather, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matThroat = makeMat('mat_horn_throat', 'stone_mineral', {
        color: pal.throat, roughness: 0.90, metalness: 0.02
    });
    const matGem = makeMat('mat_horn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    const decalMat = makeCanvasDecal('mat_horn_totem_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = pal.bone;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.22, h * 0.76);
        ctx2d.lineTo(w * 0.50, h * 0.22);
        ctx2d.lineTo(w * 0.78, h * 0.76);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.50, h * 0.56, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.feather;
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.20, h * 0.84);
        ctx2d.lineTo(w * 0.80, h * 0.84);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.24 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_horn_bone) matByName.mat_horn_bone.color.set(p.bone);
        if (matByName.mat_horn_bronze) matByName.mat_horn_bronze.color.set(p.bronze);
        if (matByName.mat_horn_iron) matByName.mat_horn_iron.color.set(p.iron);
        if (matByName.mat_horn_leather) matByName.mat_horn_leather.color.set(p.leather);
        if (matByName.mat_horn_feather) matByName.mat_horn_feather.color.set(p.feather);
        if (matByName.mat_horn_gem) {
            matByName.mat_horn_gem.color.set(g);
            setDayEmissive(matByName.mat_horn_gem, g, 0.32);
            setNightEmissive(matByName.mat_horn_gem, g, 1.48);
        }
    });

    // 1. Primary sculpted curved bone horn shaft (u: 0.02 -> 0.94, seats cleanly into hollow bell cup)
    const shaftPts = [];
    const shaftRadii = [];
    const segCount = 16;
    for (let i = 0; i <= segCount; i++) {
        const u = 0.02 + (0.92 * i) / segCount;
        shaftPts.push(evalHornPoint(u));
        shaftRadii.push(evalHornRadius(u));
    }
    const shaftGeo = bakeConvexEdgeHighlight(makeTaperedTube(shaftPts, shaftRadii, 28, 18, {
        profile: 'round', capEnds: true
    }), 0.08);
    const hornShaft = markNamedPart(makeMesh('horn_bone_shaft', shaftGeo, matBone));
    animGroup.add(hornShaft);
    shaftGeo.dispose();

    // 2. Sculpted hollow flared bell cup + deep dark inner throat cavity
    const bellFrame = markNamedPart(makeGroup('horn_bell_assembly'));
    const bellPos = evalHornPoint(0.95);
    const bellPitch = evalHornPitchX(0.95);
    bellFrame.position.set(bellPos[0], bellPos[1], bellPos[2]);
    bellFrame.rotation.x = bellPitch;
    animGroup.add(bellFrame);

    const rBellBase = evalHornRadius(0.88);
    const rBellLip = L.rBell * 1.09;
    const rBellInner = L.rBell * 0.86;
    const bellCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.085 * S],
        [rBellBase * 0.96, -0.085 * S],
        [L.rBell * 0.99, -0.015 * S],
        [rBellLip, 0.028 * S],
        [rBellLip * 0.98, 0.050 * S],
        [rBellInner, 0.048 * S],
        [rBellInner * 0.72, -0.018 * S],
        [rBellInner * 0.32, -0.072 * S],
        [0, -0.076 * S]
    ], 24), 0.12);
    const bellCup = markNamedPart(makeMesh('horn_bell_cup', bellCupGeo, matBone));
    bellFrame.add(bellCup);
    bellCupGeo.dispose();

    const throatGeo = makeLatheProfile([
        [0, -0.074 * S],
        [rBellInner * 0.30, -0.070 * S],
        [rBellInner * 0.68, -0.016 * S],
        [rBellInner * 0.93, 0.036 * S],
        [rBellInner * 0.86, 0.036 * S],
        [rBellInner * 0.56, -0.024 * S],
        [0, -0.074 * S]
    ], 20);
    bellFrame.add(makeMesh('horn_bell_throat', throatGeo, matThroat, false));
    throatGeo.dispose();

    // Bronze bell rim band & serrated crown lugs
    const bellBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S],
        [L.rBell * 1.03, -0.022 * S],
        [rBellLip * 1.045, 0.022 * S],
        [rBellLip * 1.035, 0.042 * S],
        [rBellLip * 0.96, 0.042 * S],
        [L.rBell * 0.95, -0.018 * S],
        [0, -0.022 * S]
    ], 24), 0.14);
    bellFrame.add(markNamedPart(makeMesh('horn_bell_rim_band', bellBandGeo, matBronze)));
    bellBandGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.036 * S, 0.022 * S, 0.006 * S, 2, 2.4));
    const runeStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI * 2) / 6;
        const rLug = rBellLip * 1.01;
        const lug = makeMesh(`bell_crown_lug_${i}`, lugGeo, matIron);
        lug.position.set(Math.sin(ang) * rLug, 0.012 * S, Math.cos(ang) * rLug);
        lug.rotation.y = ang;
        bellFrame.add(lug);

        if (i % 2 === 0) {
            const stud = makeMesh(`bell_rune_stud_${i}`, runeStudGeo, matGem, false);
            stud.position.set(Math.sin(ang) * (rLug + 0.011 * S), 0.012 * S, Math.cos(ang) * (rLug + 0.011 * S));
            bellFrame.add(stud);
        }
    }
    lugGeo.dispose();
    runeStudGeo.dispose();

    // 3. Sculpted bone mouthpiece cup & bronze ferrule at u = 0
    const mouthPos = evalHornPoint(0.0);
    const mouthPitch = evalHornPitchX(0.0);
    const mouthFrame = markNamedPart(makeGroup('horn_mouthpiece_assembly'));
    mouthFrame.position.set(mouthPos[0], mouthPos[1], mouthPos[2]);
    mouthFrame.rotation.x = mouthPitch;
    animGroup.add(mouthFrame);

    const mouthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S],
        [L.rMouth * 1.48, -0.024 * S],
        [L.rMouth * 1.56, -0.010 * S],
        [L.rMouth * 1.05, 0.008 * S],
        [L.rMouth * 1.18, 0.036 * S],
        [0, 0.036 * S]
    ], 18), 0.12);
    mouthFrame.add(markNamedPart(makeMesh('horn_mouthpiece_cup', mouthGeo, matBronze)));
    mouthGeo.dispose();

    const mouthBoreGeo = makeLatheProfile([
        [0, -0.0255 * S],
        [L.rMouth * 0.72, -0.0255 * S],
        [L.rMouth * 0.48, -0.016 * S],
        [0, -0.016 * S]
    ], 14);
    mouthFrame.add(makeMesh('horn_mouthpiece_bore', mouthBoreGeo, matThroat, false));
    mouthBoreGeo.dispose();

    // 4. Ergonomic spiral leather grip strictly centered at [0, 0, 0]
    const gripWrapGeo = wrapRibbonOnSurface(
        (y) => L.rGrip + 0.002 * S + Math.max(0, y) * 0.06,
        -L.gripHalfH, L.gripHalfH,
        { turns: 6.5, samples: 84, thickness: 0.0075 * S, width: 0.025 * S, embed: 0.002 * S, profile: 'strap' }
    );
    const gripWrap = markNamedPart(makeMesh('horn_leather_grip', gripWrapGeo, matLeather));
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    // 5. Natural carved bone growth ridges along upper curve
    const ridgeUs = [0.46, 0.53, 0.61, 0.72, 0.81];
    for (const [idx, u] of ridgeUs.entries()) {
        const rBase = evalHornRadius(u);
        const ridgeGeo = makeLatheProfile([
            [0, -0.011 * S],
            [rBase * 0.96, -0.011 * S],
            [rBase + 0.0065 * S, 0],
            [rBase * 0.96, 0.011 * S],
            [0, 0.011 * S]
        ], 18);
        const ridge = makeMesh(`horn_growth_ridge_${idx}`, ridgeGeo, matBone);
        const p = evalHornPoint(u);
        ridge.position.set(p[0], p[1], p[2]);
        ridge.rotation.x = evalHornPitchX(u);
        animGroup.add(ridge);
        ridgeGeo.dispose();
    }

    // 6. Heavy riveted bronze & iron clamping collars
    const collarSpecs = [
        { name: 'collar_lower_grip', u: 0.11, h: 0.036 * S, pad: 0.009 * S, mat: matBronze, rivets: 6 },
        { name: 'collar_upper_grip', u: 0.37, h: 0.044 * S, pad: 0.010 * S, mat: matBronze, rivets: 6 },
        { name: 'collar_mid_totem', u: 0.66, h: 0.056 * S, pad: 0.011 * S, mat: matIron, rivets: 8 }
    ];
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const c of collarSpecs) {
        const rC = evalHornRadius(c.u) + c.pad;
        const cPos = evalHornPoint(c.u);
        const cPitch = evalHornPitchX(c.u);
        const cGroup = markNamedPart(makeGroup(c.name));
        cGroup.position.set(cPos[0], cPos[1], cPos[2]);
        cGroup.rotation.x = cPitch;
        animGroup.add(cGroup);

        const cGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -c.h * 0.5],
            [rC * 0.92, -c.h * 0.5],
            [rC, -c.h * 0.32],
            [rC * 1.03, 0],
            [rC, c.h * 0.32],
            [rC * 0.92, c.h * 0.5],
            [0, c.h * 0.5]
        ], 20), 0.14);
        cGroup.add(makeMesh(`${c.name}_band`, cGeo, c.mat));
        cGeo.dispose();

        for (let rIdx = 0; rIdx < c.rivets; rIdx++) {
            const ang = (rIdx * Math.PI * 2) / c.rivets + Math.PI / c.rivets;
            const riv = makeMesh(`${c.name}_rivet_${rIdx}`, rivetGeo, c.mat === matBronze ? matIron : matBronze);
            riv.position.set(Math.sin(ang) * (rC + 0.002 * S), 0, Math.cos(ang) * (rC + 0.002 * S));
            cGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 7. Carved tribal totem medallion plaque + 256px surface decal on right flank
    const plaqueU = 0.66;
    const plaquePos = evalHornSurface(plaqueU, Math.PI * 0.5, 0.012 * S);
    const plaqueGroup = markNamedPart(makeGroup('horn_totem_plaque_group'));
    plaqueGroup.position.set(plaquePos[0], plaquePos[1], plaquePos[2]);
    plaqueGroup.rotation.x = evalHornPitchX(plaqueU);
    animGroup.add(plaqueGroup);

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.072 * S, 0.072 * S, 0.007 * S, 2, 2.4));
    const plaqueMesh = makeMesh('horn_totem_plaque', plaqueGeo, matBronze);
    plaqueGroup.add(plaqueMesh);
    plaqueGeo.dispose();
    mountSurfaceDecal('horn_totem_emblem', plaqueMesh, decalMat, [0.056 * S, 0.056 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: plaqueGroup
    });

    // 8. Standard energy core under core_pivot (front spine bezel at mid-totem collar)
    const corePos = evalHornSurface(0.66, 0, 0.018 * S);
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.030 * S, 0.010 * S, 2, 2.5));
    const bezelMesh = markNamedPart(makeMesh('horn_core_bezel', bezelGeo, matBronze));
    bezelMesh.position.set(corePos[0], corePos[1], corePos[2]);
    bezelMesh.rotation.x = evalHornPitchX(0.66);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const coreAnchor = evalHornSurface(0.66, 0, 0.032 * S);
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, coreAnchor, {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('horn_spirit_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 9. Back-spine leather carrying sling strap + bronze D-rings (details back_34 & top_down)
    const slingBot = evalHornSurface(0.11, Math.PI, 0.012 * S);
    const slingTop = evalHornSurface(0.66, Math.PI, 0.014 * S);
    const dRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
    for (const [idx, sp] of [slingBot, slingTop].entries()) {
        const dRing = makeMesh(`horn_sling_ring_${idx}`, dRingGeo, matBronze);
        dRing.position.set(sp[0], sp[1], sp[2] - 0.008 * S);
        dRing.rotation.y = Math.PI * 0.5;
        animGroup.add(dRing);
    }
    dRingGeo.dispose();

    const slingMidY = (slingBot[1] + slingTop[1]) * 0.5;
    const slingMidZ = Math.min(slingBot[2], slingTop[2]) - 0.088 * S;
    const slingGeo = makeTaperedTube([
        [0, slingBot[1], slingBot[2] - 0.014 * S],
        [-0.012 * S, slingMidY - 0.05 * S, slingMidZ * 0.92],
        [-0.016 * S, slingMidY + 0.04 * S, slingMidZ],
        [0, slingTop[1], slingTop[2] - 0.014 * S]
    ], [0.013 * S, 0.015 * S, 0.015 * S, 0.013 * S], 18, 8, {
        profile: 'strap', aspect: 0.28, normalHint: [0, 0, -1]
    });
    animGroup.add(markNamedPart(makeMesh('horn_carrying_sling', slingGeo, matLeather)));
    slingGeo.dispose();

    // 10. Optional tribal fetish assembly: twin tusk fangs + skinned tassel + bone beads + feathers
    if (hasTribalFetish) {
        for (const sx of [-1, 1]) {
            const fangBase = evalHornSurface(0.66, sx * Math.PI * 0.42, 0.006 * S);
            const fangGeo = bakeConvexEdgeHighlight(makeTaperedTube([
                fangBase,
                [fangBase[0] + sx * 0.045 * S, fangBase[1] + 0.036 * S, fangBase[2] + 0.024 * S],
                [fangBase[0] + sx * 0.068 * S, fangBase[1] + 0.095 * S, fangBase[2] + 0.058 * S]
            ], [0.016 * S, 0.011 * S, 0.003 * S], 10, 8, { capEnds: true }), 0.10);
            animGroup.add(makeMesh(`horn_totem_fang_${sx > 0 ? 'l' : 'r'}`, fangGeo, matBone));
            fangGeo.dispose();
        }

        const hangPos = evalHornSurface(0.66, 0, 0.008 * S);
        const hangRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
        const hangRing = makeMesh('horn_fetish_ring', hangRingGeo, matBronze);
        hangRing.position.set(hangPos[0], hangPos[1] - 0.022 * S, hangPos[2] + 0.014 * S);
        animGroup.add(hangRing);
        hangRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [
            hangPos[0], hangPos[1] - 0.030 * S, hangPos[2] + 0.016 * S
        ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('horn_fetish_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, 0.008 * S], [0.014 * S, -0.140 * S, 0.014 * S]
        ], [0.012 * S, 0.016 * S, 0.007 * S], matLeather, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.34
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const beadGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
        for (let bi = 0; bi < 2; bi++) {
            const bead = makeMesh(`fetish_bone_bead_${bi}`, beadGeo, matBone);
            bead.position.set(0, -0.020 * S - bi * 0.026 * S, 0);
            tassel.bones[0].add(bead);
        }
        beadGeo.dispose();

        const featherSpecs = [
            { side: 'l', rotY: 0.45, rotX: 1.38, len: 0.115 * S, w: 0.030 * S, mat: matFeather },
            { side: 'r', rotY: -0.42, rotX: 1.44, len: 0.105 * S, w: 0.028 * S, mat: matBone },
            { side: 'l', rotY: 0.08, rotX: 1.52, len: 0.125 * S, w: 0.032 * S, mat: matFeather }
        ];
        for (const [fi, f] of featherSpecs.entries()) {
            const fGeo = makeFeatherGeo(f.len, f.w, 0.004 * S, { side: f.side, style: 'avian_organic', droop: 0.012 * S });
            const fMesh = makeMesh(`fetish_feather_${fi}`, fGeo, f.mat);
            fMesh.position.set(0, -0.008 * S, 0);
            fMesh.rotation.set(f.rotX, f.rotY, 0);
            tassel.tipBone.add(fMesh);
            fGeo.dispose();
        }
    }

    // 11. Hardware sockets & analytical collider
    const bellTip = evalHornPoint(1.0);
    const bellTipPitch = evalHornPitchX(1.0);
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, bellTip, [bellTipPitch, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_tribal_bone_horn', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}